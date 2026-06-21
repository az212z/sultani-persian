# IMAGE-NOTES — sultani-persian (Persian / Iranian)

Source: real Google-Maps photos in `assets/img_raw/` (11 raw). Finished set in `assets/img/` (8 files). Pillow-only processing, no AI generation.

## Hero
- `hero.jpg` ← r-8 (saffron-rice kebab platter on marble). Strongest, most premium plated shot.

## Kept (8 → img/)
| out | raw | ratio | subject |
|-----|-----|-------|---------|
| hero.jpg | r-8 | 16:9 | kebab + saffron rice platter (marble) |
| g1.jpg | r-4 | 4:5 | kebab w/ saffron rice, herbs |
| g2.jpg | r-6 | 16:9 | gold/green plush interior |
| g3.jpg | r-7 | 4:3 | teal lounge interior |
| g4.jpg | r-5 | 16:9 | plush dining interior |
| g5.jpg | r-3 | 4:5 | table setting w/ fresh juice |
| g6.jpg | r-10 | 4:5 | dessert / drink |
| g7.jpg | r-11 | 4:3 | herb stew (ghormeh) in copper pot |

## Excluded
- r-1 — logo "S" placeholder graphic, not a real photo.
- r-2 — menu / price board (text).

## Processing
- Smart-crop via `ImageOps.fit` (LANCZOS, centered) to 16:9 (1600x900), 4:3 (1200x900), 4:5 (960x1200).
- Grade: autocontrast(cutoff 0.4), brightness 1.03, contrast 1.06, color 1.12, sharpness 1.18, UnsharpMask(1.4,72,2). Consistent across the set (warm gold/saffron tone suits the upscale interiors).
- Export: progressive JPEG q88, long edge ≤1600. All outputs verified to load.
