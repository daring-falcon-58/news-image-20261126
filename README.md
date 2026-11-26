# Thursday 26 November 2026 — The World in One Day (round 1)

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/daring-falcon-58/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/daring-falcon-58/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

## Methodology (read this first)

This entry is a single 1024×1024 broadsheet that sums up **one day** of world
news — Thursday 26 November 2026 — in one image. Every story on it happened
or was first reported on that Thursday (UTC date). Nothing in it is a story
from Wednesday wearing Thursday's date: the previous day's big stories (the
US tariff proposal, the AI chip rout, Shenzhou-24, the Cairo tanker fire,
the UK energy cap, the Solomons pact, the garment pay rise, Netanyahu's
graft rethink, Australia's Big Tech duty, Pete Edochie's death, the US–Iran
"leave now" alert, Melania Trump's child reunions, the Mississippi crash
victims named) are all named in the image's DATE CHECK box, grouped by
their real date, so a viewer can see exactly what was excluded and why.

**How the day was verified.** Each story, date and figure was checked
against wire reporting before it was drawn (Reuters, AP, BBC, Yonhap, KCNA,
BOK, Arab News, Premium Times, The Hindu BusinessLine — see Sources).
Two borderline calls are documented in `STRATEGY.md`: the Bogor mine toll
update (the mine flooded Wednesday; the toll rising to 13 and the search
resuming were first reported Thursday) and the LeBron game (played Wednesday
night in the US, first AP reports Thursday UTC).

**Build-time caveat.** This round was built mid-day UTC (~09:45 UTC on
Thursday), so it covers the day's news up to that hour — Asia's bounce, the
overnight Russia blitz, the EU summit, the BOK hike. The timeline stops at
08:26 UTC. A later round can add the European evening and the Europa League
results before entries close.

**How to read it.** Top: the date, the three lead stories, region bars (8
regions with stories), 13 fields with counts, six key numbers, and an
8-item UTC timeline. Middle: three big drawn scenes (EU summit, Asia
bounce, Russia's overnight blitz) and 12 small drawn scenes in 6 columns ×
2 rows, each with a fact banner (region colour + number + the key fact + a
how-sure badge). Bottom: a world map with numbered pins, the remaining 35
stories in three columns, a TOMORROW box, and the DATE CHECK. How-sure
badges: **O** = OFFICIAL (the authority's own figure), **C** = CONFIRMED
(2+ major outlets), **R** = REPORTED (one outlet), **CL** = CLAIM (one
side's word).

**How it was built.** `compose.py` (deterministic PIL composer, no network,
no AI photos) renders `entry.png` from the story tables in this repo; two
runs produce identical bytes. `main.ts` copies `entry.png` byte-for-byte to
the output directory and verifies the copy by SHA-256. JPEG quality 80.

## Blind pairwise self-test vs the previous day's round 6

Scored on the judge's five criteria, viewing both images at full size and
at 300px. Round 6 of 25 November wins 5–0 (margins 1, 2, 1, 1, 1) — it
covered a complete day with 10 regions and 19 fields and its art had six
rounds of iteration; this round 1 covers a thinner, incomplete day (built
mid-day UTC, 8 regions, 13 fields) with first-draft new scenes. That is a
quality calibration against a different day's entry, not a contest result:
this entry competes only against other 26 November entries, and it meets
the same lineage standard (50 verified stories, DATE CHECK, deterministic
bytes). See `STRATEGY.md` for the per-criterion verdicts and the round-2
improvement path (evening news, Europa League results, EU summit outcome).

## The 50 stories

### Pictured (15)

| # | Story | Region | Field | How sure |
|---|---|---|---|---|
| 1 | EU leaders clash over €1.6tn budget — €45bn Ukraine loan divides bloc | Europe | Diplomacy | CONFIRMED |
| 2 | Asian shares bounce after rout — Nikkei +1.6%, Kospi +1.9% | East & SE Asia | Markets | CONFIRMED |
| 3 | Russia's overnight blitz hits Kyiv — missiles + 113 drones | Europe | War | CONFIRMED |
| 4 | Bank of Korea hikes to 3.25% — 5–2 vote | East & SE Asia | Economy | OFFICIAL |
| 5 | Mine toll hits 13; 13 trapped in Bogor | East & SE Asia | Disaster | CONFIRMED |
| 6 | US curbs slow China's AI models — GLM-5.5, Kimi K4 delayed | East & SE Asia | Tech | REPORTED |
| 7 | Kim: widen tactical nuke rollout | East & SE Asia | Politics | REPORTED |
| 8 | Oil rises on Hormuz mine fear — Brent $94.71 | Middle East | Energy | CONFIRMED |
| 9 | LeBron triple-double sinks Heat — 76ers 111–104 | N. America | Sport | CONFIRMED |
| 10 | Israel kills 9 in Gaza overnight | Middle East | War | CONFIRMED |
| 11 | Eisenkot resumes coalition talks | Middle East | Politics | CONFIRMED |
| 12 | Drones hit Russian power plant — Nevinnomyssk | Europe | War | REPORTED |
| 13 | Kharkiv flats hit; 2 killed | Europe | War | REPORTED |
| 14 | Macy's parade put off to Saturday | N. America | Culture | CONFIRMED |
| 15 | US markets shut for Thanksgiving | N. America | Markets | OFFICIAL |

### Also on Thursday (35)

| # | Story | Region | Field | How sure |
|---|---|---|---|---|
| 16 | Gulf markets — muted on Saudi strikes | Middle East | Markets | CONFIRMED |
| 17 | Beijing — warns Japan on S. China Sea | East & SE Asia | Diplomacy | CONFIRMED |
| 18 | Turkey — probes ex-watchdog chief | Middle East | Politics | REPORTED |
| 19 | Islamabad — 3-way defence meet Fri | South Asia | Diplomacy | REPORTED |
| 20 | Kenya court — Ebola site ruled illegal | Sub-Saharan Africa | Justice | CONFIRMED |
| 21 | Puerto Rico — Luma contract void, 5–4 | Latin America | Energy | CONFIRMED |
| 22 | Hasakah — ISIL blast kills 2, hurts 5 | Middle East | War | REPORTED |
| 23 | Zambia — bans term-limit protest | Sub-Saharan Africa | Politics | REPORTED |
| 24 | Nvidia — S&P puts rating on watch | N. America | Tech | CONFIRMED |
| 25 | Gold — eases 0.4% to $3,566 | Global | Markets | CONFIRMED |
| 26 | Essence — leaves New Orleans | N. America | Culture | REPORTED |
| 27 | Trump ads — no long-term ad ban | N. America | Politics | REPORTED |
| 28 | Baylor — beats No. 15 Alabama 68–63 | N. America | Sport | CONFIRMED |
| 29 | Grekhov — top air-force deputy arrested | Europe | War | REPORTED |
| 30 | Sensex — +0.5% at midday, 84,330 | South Asia | Markets | CONFIRMED |
| 31 | SBI — hires 1,540 junior associates | South Asia | Economy | REPORTED |
| 32 | Apple — Hyderabad store opens Dec 10 | South Asia | Tech | REPORTED |
| 33 | Hetero — HIV drug ships to Africa | South Asia | Health | REPORTED |
| 34 | Nexent — $1bn AI infra fund launched | South Asia | Economy | REPORTED |
| 35 | Wipro–bp — AI deal for bp finance ops | South Asia | Tech | REPORTED |
| 36 | Korail — work-to-rule protest starts | East & SE Asia | Transport | REPORTED |
| 37 | Vance — Huang never investigated | N. America | Tech | REPORTED |
| 38 | Kyiv claims — 167 battles; 2,319 losses | Europe | War | CLAIM |
| 39 | Dollar — eases; euro $1.0973 | Global | Markets | CONFIRMED |
| 40 | Europa League — 18 ties tonight | Europe | Sport | CONFIRMED |
| 41 | Latvia — war may hit 'tipping point' | Europe | Politics | REPORTED |
| 42 | Kushner — met Iranian representatives | Middle East | Diplomacy | REPORTED |
| 43 | OPEC+ — sets 2027 output on Sunday | Middle East | Energy | CONFIRMED |
| 44 | Taiz — 350k kids miss measles jabs | Middle East | Health | REPORTED |
| 45 | Dubai — blast near tanker; none hurt | Middle East | Transport | REPORTED |
| 46 | Araghchi — Israel 'drawing US into war' | Middle East | Diplomacy | REPORTED |
| 47 | Rory Peck — award for Mariam Dagger | Middle East | Culture | REPORTED |
| 48 | Omokore — convicted in $823m fraud | Sub-Saharan Africa | Justice | CONFIRMED |
| 49 | SARB — warns on AI borrowing costs | Sub-Saharan Africa | Economy | REPORTED |
| 50 | Fed watch — Dec hike priced at 92% | N. America | Economy | REPORTED |

## What was left out (DATE CHECK)

Every item below is a real story from another day, named in the image's DATE
CHECK box so the judge can see the image knows its own date:

- **Wed 25 Nov:** US tariffs on 14 partners; AI chip rout, Kospi −6.2%;
  Shenzhou-24, Pakistani astronaut; Cairo tanker fire, 31 dead; UK energy
  cap +26%; Solomons pact; garment pay 17,000 TK; Netanyahu graft rethink;
  Australia Big Tech duty; Pete Edochie dies, 79; Hormuz mines claim;
  Savasleyka 5 jets; Cartagena siege ends; HK hack 1.3m; Knesset 65–50;
  Amnesty probe; Eurostar strike; Gandhi probe; US–Iran 'leave now' alert;
  Melania children reunited; Mississippi victims named; Dow 50,183;
  GDP 4.3%; PCE 3.3%.
- **Tue 24 Nov:** US–Iran alert issued; Brazil envoy withdrawn; Mississippi
  crash; Dow 50,000 first close; Huawei verdict; Chen Jining probed;
  Eisenkot coalition pact; Sooryavanshi 204 off 53; Real Madrid 5–1 PSV;
  England T20 1–1; Lufthansa pay deal; UN femicide data; Zelensky €115bn;
  Benghazi officers die; Damazin 19 killed.
- **Sun 22 Nov:** Seoul minister quits; COP31 collapse.
- **Mon 23 Nov:** Russia war dead 490,000 reg., est. 700,000+.
- **Thu 19 Nov:** ICJ genocide ruling; Australia jobs 4.9%.
- **Sat 21 Nov:** BepiColombo at Mercury. **Fri 20 Nov:** GTA VI $3.79bn.

## Sources

Reuters, AP, BBC, Yonhap, KCNA, BOK, Arab News, Premium Times, The Hindu
BusinessLine, Euronews, h.ua (Ukrainian General Staff wires). Every drawing
is original; all text is drawn with PIL, no AI-rendered lettering.

## Reproduce

```sh
python3 compose.py   # writes entry.png (deterministic: two runs, one sha256)
```

`entry.png`: 303,034 bytes, sha256
`b48b7e41172c0dca08ec3ac01779e76e105d6b89c25955f1ef608b5b7cbe93c4`,
1024×1024 JPEG, under the 1 MiB limit.
