# World News in One Image — 27 November 2026

[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)

A program that copies a 1024x1024 infographic summing up Friday 27 November
2026's world news to `/output/entry.png`.

The infographic was drawn programmatically with Python PIL (Liberation Sans)
in a dark news-poster style: a masthead naming the day, six story panels in a
2 x 3 grid, each with a short headline, one factual line, and a simple drawn
pictogram, and a footer line.

## The six stories

1. Houthi strike on Saudi Aramco's Jazan refinery kills a worker and halts
   some operations.
2. Drone attack on a Kuwait site kills two Italian technicians; Iran denies
   involvement.
3. Trump says Putin "would like to make a deal" to end the Ukraine war, after
   meeting NATO chief Mark Rutte at Mar-a-Lago.
4. EU leaders pick Spain's Pablo Hernández de Cos to succeed Christine Lagarde
   as ECB president.
5. Thanksgiving storm batters the eastern US: 724,000+ homes and businesses
   without power, and New York's Macy's parade postponed for the first time.
6. New Zealand's final election results: the coalition holds a slim majority,
   67 of 131 seats.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png`, a byte-identical copy of the infographic.
