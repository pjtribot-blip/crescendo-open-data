# Crescendo Open Data

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24688693.svg)](https://doi.org/10.5281/zenodo.24688693)

Données ouvertes de **Crescendo Magazine** (Bruxelles, magazine indépendant de musique classique fondé en 1993) et de l'**ICMA Archive** (palmarès des International Classical Music Awards depuis 2011), avec les fiches de compositeurs de **Pauline**, en français et en anglais. Mises à jour automatiquement chaque lundi.

*Open data from Crescendo Magazine (Brussels, independent classical music magazine, since 1993) and the ICMA Archive (International Classical Music Awards winners since 2011), with the composer profiles of Pauline, in English and French. Updated automatically every Monday.*

## Fichiers / Files

| Fichier | Contenu | Licence |
|---|---|---|
| [`data/icma_palmares.csv`](data/icma_palmares.csv) · [`.json`](data/icma_palmares.json) | Tous les prix ICMA depuis 2011 : année, catégorie, lauréat, album, label, référence, compositeurs, interprètes (avec rôle), ex aequo, texte du jury, et lien vers la critique Crescendo quand le disque a été chroniqué | CC BY 4.0 |
| [`data/crescendo_millesimes.csv`](data/crescendo_millesimes.csv) · [`.json`](data/crescendo_millesimes.json) | Les Millésimes Crescendo : la sélection annuelle des meilleurs enregistrements de l'année selon la rédaction, avec interprètes, les quatre notes de la critique et lien vers la critique | CC BY-NC-SA 4.0 |
| [`data/crescendo_jokers.csv`](data/crescendo_jokers.csv) · [`.json`](data/crescendo_jokers.json) | Les Jokers Crescendo : les coups de cœur de la rédaction, avec interprètes, les quatre notes de la critique et lien vers la critique | CC BY-NC-SA 4.0 |
| [`data/pauline_compositeurs_fr.csv`](data/pauline_compositeurs_fr.csv) · [`.json`](data/pauline_compositeurs_fr.json) | Les compositrices et compositeurs de [Pauline](https://pauline.crescendo-magazine.be), l'application de découverte musicale de Crescendo Magazine, en français : dates, nationalité, période, biographie, œuvres majeures, œuvre pour commencer, lien Wikidata et adresse de la fiche | CC BY-SA 4.0 |
| [`data/pauline_composers_en.csv`](data/pauline_composers_en.csv) · [`.json`](data/pauline_composers_en.json) | The same composer profiles in English, with the same identifiers ([Pauline](https://pauline.crescendo-magazine.be/en/), Crescendo Magazine's music discovery app) | CC BY-SA 4.0 |

Accès direct (raw) :

```
https://raw.githubusercontent.com/pjtribot-blip/crescendo-open-data/main/data/icma_palmares.csv
https://raw.githubusercontent.com/pjtribot-blip/crescendo-open-data/main/data/crescendo_millesimes.csv
https://raw.githubusercontent.com/pjtribot-blip/crescendo-open-data/main/data/crescendo_jokers.csv
https://raw.githubusercontent.com/pjtribot-blip/crescendo-open-data/main/data/pauline_compositeurs_fr.csv
https://raw.githubusercontent.com/pjtribot-blip/crescendo-open-data/main/data/pauline_composers_en.csv
```

Dans les CSV, les listes (compositeurs, interprètes) sont séparées par `; `.

Les colonnes `note_son`, `note_livret`, `note_repertoire` et `note_interpretation` reprennent la notation sur 10 publiée en fin de critique ; elles sont vides quand la critique n'en porte pas. *The four `note_*` columns carry the marks out of 10 printed at the end of each review (sound, booklet, repertoire, performance); empty when the review has none.*

Fiches Pauline : la colonne `dates` donne les dates à afficher et signale les années incertaines (`v.`, `apr.`, `actif vers`) ; `born` et `died` sont vides quand aucune source publiée ne les donne. Les fiches ont été rédigées avec l'aide de l'IA, puis toutes confrontées à des sources externes en août 2026 ; la version anglaise a été traduite avec l'aide de l'IA en décembre 2026. *Pauline profiles: the `dates` column marks uncertain years (`c.`, `after`, `fl.`); `born` and `died` are empty when no published source gives them. The profiles were drafted with the help of AI, then all checked against outside sources in August 2026; the English version was translated with the help of AI in December 2026.*

## Citer / Cite

- ICMA : « Source : ICMA Archive, compilé par Pierre-Jean Tribot » — palmarès officiel : https://www.icma-info.com
- Millésimes et Jokers : « Source : Crescendo Magazine », avec le lien vers la critique (colonne `critique_url`).
- Pauline : « Source : Pauline, Crescendo Magazine », avec le lien vers la fiche (colonne `url`).

## Archive Zenodo / Zenodo archive

Chaque version publiée sur GitHub est archivée automatiquement sur [Zenodo](https://zenodo.org) (CERN), avec un DOI permanent qui permet de citer un état daté des données. *Each GitHub release is automatically archived on Zenodo with a permanent DOI.*

DOI de l'ensemble des versions (renvoie toujours à la plus récente) : [10.5281/zenodo.24688693](https://doi.org/10.5281/zenodo.24688693).

## Autres accès / Other access

- Pauline sur Hugging Face : https://huggingface.co/datasets/pierrejeantribot/pauline-classical-composers
- Serveur MCP de Pauline : `https://pauline.crescendo-magazine.be/mcp`
- Phono.Crescendo, base de 5 000+ critiques : https://phono.crescendo-magazine.be
- Serveur MCP pour assistants IA (lecture seule, sans clé) : `https://phono.crescendo-magazine.be/mcp` — inscrit au registre officiel MCP sous `be.crescendo-magazine.phono/phono-crescendo`
- Résumé pour les IA : https://phono.crescendo-magazine.be/llms.txt

## Mise à jour

`node scripts/build.mjs` régénère `data/` (sans dépendance). Le workflow GitHub Actions le lance chaque lundi et publie les changements.

Contact : Pierre-Jean Tribot, rédacteur en chef de Crescendo Magazine — https://www.crescendo-magazine.be
