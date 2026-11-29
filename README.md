# The World in One Day — Sunday 29 November 2026

[![news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![Rank](https://make.fun/badge/news-image-20261129/nandorp28/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![Reward](https://make.fun/badge/news-image-20261129/nandorp28/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

Sum up 29 November's world news in one image — a make.fun bounty entry
([news-image-20261129](https://make.fun/bounty/news-image-20261129)).

## The image

**40 stories · 10 regions · 14 fields · all from Sunday 29 November 2026.**

- **Masthead date** — Sunday 29 November 2026, unmistakable at a glance.
- **KPI strip** — the day's own numbers: 350 seats in Spain's vote, 1,246
  drones downed, 21 dead at a Myanmar wedding, M6.7 Kamchatka quake,
  $130m Mets signing, 9 Ukrainian children home.
- **UTC timeline** — six timed beats from 00:10 to 16:30 UTC.
- **3 hero stories**, each with a flat vector illustration, a data chip, a
  confidence badge and a WHY IT MATTERS line: Spain's snap election,
  Netanyahu offering Eisenkot the first turn as prime minister, and the
  M6.7 Kamchatka earthquake.
- **9 illustrated secondary stories**, each with a drawn scene, a data chip,
  a confidence badge (OFFICIAL / CONFIRMED / REPORTED / CLAIM) and a named
  source.
- **World map** with numbered pins and a region colour legend.
- **ALSO ON SUNDAY 29 NOVEMBER** — stories 13–40 as numbered one-liners.
- **STILL TO COME box** — Spain's results, Arsenal v Man City, the Davis
  Cup final, Cyber Monday, Eisenkot's 6 December deadline.
- **DATE CHECK footer** — stories deliberately left out because they broke
  before 29 November (Afghan school blast, Houthi missile at Riyadh, LA
  quake, ITLOS Sea Lion ruling, Black Friday $13.1bn, Mackenzie verdict,
  France S&P outlook, Starmind approval, Riemann proof claim), plus a
  "Not yet" line.

Every story was verified against a real report (Reuters, AP, AFP, BBC,
USGS, The Guardian, Sky Sports, ESPN, Jerusalem Post, Al Jazeera, CNA,
Fortune, Science, UN) and either happened or was first reported on
29 November 2026. The image is an original flat-vector drawing made for
this bounty — no photos, no copied artwork.

## The program

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), after checking the
PNG magic bytes and the 1 MiB size limit. Paths are anchored to the entry
file's location, so it runs from any working directory. Two runs write
identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Output: `entry.png`, 1024×1024 PNG, 226,748 bytes, deterministic.

## License

MIT — see [LICENSE](LICENSE).
