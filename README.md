# THE WORLD — Saturday, 28 November 2026

[![news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/competitions/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/kriptmwan/news-image-20261128/rank.svg)](https://make.fun/competitions/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/kriptmwan/news-image-20261128/reward.svg)](https://make.fun/competitions/news-image-20261128)

One image summing up the world's news of **Saturday, 28 November 2026** — a
make.fun competition entry ([news-image-20261128](https://make.fun/bounty/news-image-20261128)).

A newspaper front page, drawn fresh for this day:

- **Lead — Israel:** Netanyahu offers Eisenkot first turn in a rotation unity
  government, forgoing the largest-party principle.
- **Middle East:** U.S. forces disable a Palau-flagged ship in the Gulf of
  Oman over the Iran blockade.
- **Americas:** Macy's Thanksgiving parade stages its first-ever
  weather-delayed do-over; a magnitude 5.0 quake shakes Southern California,
  glass shattering at LAX.
- **Europe:** Ukraine reports 162 drones overnight; Kyiv marks the Holodomor.
- **Economy:** Black Friday online sales hit $13.1 billion, up 11%.
- **Asia:** Taiwan's opposition keeps control of Taipei.
- **In brief:** the Trump-backed World Liberty token falls ~50%; protests in
  Tirana; a cyberattack hits Britain's welfare services; Brentford thrash
  Manchester United 4–0.

## How it works

`main.ts` (Node 22, standard library only) copies the shipped `entry.png`
(1024×1024, under 1 MiB) to `/output/entry.png`, verifying the PNG header,
dimensions and size first. It runs twice and writes the same bytes both times,
with no network.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
