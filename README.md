# Company search

Find a company by name, old name or company number, even with a spelling mistake.
Built over a list of 600 made-up companies.

**Live page:** https://sulochana-ux.github.io/company-search/

## Run it
    npm start      # then open http://localhost:8000
    npm test       # search tests, needs Node 20 or later

There is no build step and there are no runtime dependencies.

## How the parts connect
    data/companies.csv -> search.js (parse, index, rank) -> app.js (draw) -> index.html + styles.css

`search.js` never touches the page, so it is tested directly in Node.

Example: `vasundhara packging`
1. It doesn't look like a company number, so it is treated as a name.
2. A state or year typed with the name is set aside and used to rank matches.
3. It is split into words; "private" and "limited" are set aside.
4. Each word is compared with each word of every current and old name, allowing
   one or two letter mistakes depending on length.
5. Companies matching all words are ranked; current names rank above old ones.
6. Each result says why it matched.

## Decisions
| Choice | Why | Given up |
|---|---|---|
| Search in the browser | 600 rows; no server to run or wait for | Would not suit millions of companies |
| Own matching, about 200 lines | Each match can be explained to the user | A search library would handle more languages and cases |
| Show number, state, date, capital and status on each result | Many companies share a name, some in the same state | Longer result rows |
| Details open in place | Keeps your position in the list on a phone | No separate page per company (the search itself has a shareable link) |

## Known limits
- Words that sound alike but are spelt very differently will not match.
- Very short words (three letters or fewer) must be spelt correctly.
- The whole list is downloaded and scanned on each search.
