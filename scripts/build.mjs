// Régénère les fichiers de data/ à partir des sources publiques :
// - base ICMA (Supabase, clé publiable en lecture seule)
// - export Phono.Crescendo des Millésimes et Jokers
// - fiches de compositeurs de Pauline, en français et en anglais
// Aucune dépendance : node scripts/build.mjs
import { writeFile, mkdir, readFile } from 'node:fs/promises'

const ICMA = 'https://iymjbxvtpdnclyijdzcx.supabase.co/rest/v1/'
const KEY = 'sb_publishable_l4hD1LSdT6h9WVqETyO2dw_2m60io_G'
const PHONO = 'https://phono.crescendo-magazine.be/api/export/distinctions'
const PAULINE = 'https://pauline.crescendo-magazine.be/'
const ICMA_CRITIQUES = 'https://raw.githubusercontent.com/pjtribot-blip/ref-crescendo/main/lib/icma-critiques.js'

const csvCell = v => {
  const s = v == null ? '' : Array.isArray(v) ? v.join('; ') : String(v)
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}
const toCsv = (rows, cols) => [cols.join(','), ...rows.map(r => cols.map(c => csvCell(r[c])).join(','))].join('\n') + '\n'
const save = async (name, rows, cols, meta) => {
  await writeFile(`data/${name}.json`, JSON.stringify({ ...meta, total: rows.length, data: rows }, null, 2) + '\n')
  await writeFile(`data/${name}.csv`, toCsv(rows, cols))
  console.log(`${name} : ${rows.length} lignes`)
}

async function icma() {
  const select = 'id,year,laureate_name,album_title,label_reference,jury_text,ex_aequo,source_url,' +
    'icma_categories(slug,label_en,label_fr,section,display_order),icma_labels(name),' +
    'icma_awards_composers(icma_persons(name)),icma_awards_performers(role,icma_persons(name))'
  const r = await fetch(`${ICMA}icma_awards?select=${select}&order=year.desc,id.asc&limit=5000`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } })
  if (!r.ok) throw new Error('ICMA ' + r.status)
  const awards = await r.json()
  let critiques = {}
  try {
    const js = await (await fetch(ICMA_CRITIQUES)).text()
    for (const [, id, url] of js.matchAll(/(\d+)\s*:\s*'(https:[^']+)'/g)) critiques[id] = url
  } catch { critiques = {} }
  const rows = awards
    .sort((a, b) => b.year - a.year || (a.icma_categories?.display_order ?? 99) - (b.icma_categories?.display_order ?? 99) || a.id - b.id)
    .map(a => ({
      icma_id: a.id,
      year: a.year,
      section: a.icma_categories?.section,
      category: a.icma_categories?.slug,
      category_en: a.icma_categories?.label_en,
      category_fr: a.icma_categories?.label_fr,
      laureate: a.laureate_name,
      album: a.album_title,
      label: a.icma_labels?.name,
      label_reference: a.label_reference,
      composers: (a.icma_awards_composers || []).map(x => x.icma_persons?.name).filter(Boolean),
      performers: (a.icma_awards_performers || []).map(x => x.icma_persons?.name && `${x.icma_persons.name}${x.role ? ` (${x.role})` : ''}`).filter(Boolean),
      ex_aequo: !!a.ex_aequo,
      crescendo_review_url: critiques[a.id] || null,
      source_url: a.source_url,
      jury_text: a.jury_text,
    }))
  await save('icma_palmares', rows,
    ['icma_id', 'year', 'section', 'category', 'category_en', 'category_fr', 'laureate', 'album', 'label', 'label_reference', 'composers', 'performers', 'ex_aequo', 'crescendo_review_url', 'source_url', 'jury_text'],
    { source: 'ICMA Archive, compiled by Pierre-Jean Tribot (https://icma-sigma.vercel.app), from official ICMA announcements', license: 'CC BY 4.0', generated: new Date().toISOString() })
}

async function crescendo() {
  const r = await fetch(PHONO)
  if (!r.ok) { console.log('Export Phono indisponible (' + r.status + ') : fichiers Crescendo conservés'); return }
  const { albums } = await r.json()
  const cols = ['id', 'titre', 'compositeurs', 'interpretes', 'label', 'date_critique', 'critique_url', 'millesime_annee', 'millesime_categorie', 'millesime_libelle', 'joker', 'note_son', 'note_livret', 'note_repertoire', 'note_interpretation']
  const meta = { source: 'Crescendo Magazine — Phono.Crescendo (https://phono.crescendo-magazine.be)', license: 'CC BY-NC-SA 4.0', generated: new Date().toISOString() }
  await save('crescendo_millesimes', albums.filter(a => a.millesime_annee).sort((a, b) => b.millesime_annee - a.millesime_annee || a.id - b.id), cols, meta)
  await save('crescendo_jokers', albums.filter(a => a.joker), cols, meta)
}

async function pauline() {
  const lire = async f => {
    const r = await fetch(PAULINE + f)
    if (!r.ok) throw new Error(f + ' : ' + r.status)
    return r.json()
  }
  let fr, en
  try {
    [fr, en] = await Promise.all([lire('compositeurs.json'), lire('en/composers.json')])
    if (fr.compositeurs.length < 500 || fr.compositeurs.length !== en.composers.length) throw new Error('corpus incomplet')
  } catch (e) { console.log('Pauline indisponible (' + e.message + ') : fichiers conservés'); return }
  const cols = ['id', 'name', 'gender', 'born', 'died', 'dates', 'nationality', 'period', 'familiarity', 'accessibility', 'emerging', 'description', 'keyWorks', 'entryWork', 'wikidata', 'url']
  const adresses = Object.fromEntries(en.composers.map(c => [c.id, c.url_fr]))
  // `dates` est toujours rempli quand une année est connue ; il porte les réserves (v., apr. / c., after)
  const lignes = (liste, url) => liste.map(c => Object.fromEntries(cols.map(k => [k,
    k === 'dates' ? c.dates || (c.born ? `${c.born}–${c.died || ''}` : null) : k === 'url' ? url(c) : c[k] ?? null])))
  const meta = m => ({ source: `Pauline — Crescendo Magazine (${m.source})`, version: m.version, license: 'CC BY-SA 4.0', generated: m.generated })
  await save('pauline_compositeurs_fr', lignes(fr.compositeurs, c => adresses[c.id]), cols, meta(fr._meta))
  await save('pauline_composers_en', lignes(en.composers, c => c.url), cols, meta(en._meta))
}

await mkdir('data', { recursive: true })
await icma()
await crescendo()
await pauline()
