# Refined wallpaper catalog

The 2026-10-07 pass applied the sunny detail treatment to the six other desktop
scenes in that release. The current catalog and how it restores preferences are
documented in [Wallpaper artwork and shell](scene-atlas.md).

## Artwork and delivery

- Built-in `image_gen` edited each original atlas image as a reference-preserving detail redraw. No paid API, super-resolution, interpolation enlargement, or 3D was used.
- The six new native outputs are all **1586 × 992**; these are not 4K images. 晴窗 reuses the previously approved image at the same dimensions.
- Generated PNGs are preserved in `docs/atlas-refined-source/`. Full prompts are in `docs/atlas-refined-prompts.json`; the reused sunny prompt remains in `docs/cinema-wallpaper-refinement-prompt.txt`.
- `assets/images/atlas-refined/{id}.webp` is full-size lossless WebP. All seven decoded RGBA buffers were checked byte-for-byte against their source PNG and are identical.
- `{id}-mobile.webp` is deliberately downscaled to 960 × 601; `{id}-thumb.webp` to 320 × 201, then losslessly encoded. The picker uses lazy thumbnails, not full images; first paint and runtime adopt the same full/mobile image node.
- Exact source filenames, sizes and pixel checks are in `atlas-refined-manifest.json`. Full files are 1.9–2.4 MB, mobile files 0.7–0.9 MB; preserving painted detail costs more bandwidth than the original lossy atlas. Only the selected full/mobile image loads before the picker is opened.
- The full-size source images record this artwork pass. The current site serves
  refined derivatives for 暮云, 晴窗 and 光庭.

## Visual review

Root and independent reviewer compared all six original/candidate pairs. The principal composition and object locations remain recognizable. Four painted scenes retain their 2D illustration treatment; 雪原 and 星海 retain fine pixel clusters. No cropped focal objects, obvious sharpening halos, or malformed main geometry were observed.

New versions have more descriptive foreground structure and slightly stronger local contrast. 水巷 is somewhat clearer and less misty; 光庭 has a bluer sky; 星海 has more distinct stars/reflections. These are generated redraws, not exact recovery of missing original information. Higher zoom still eventually exceeds the native pixel count; lossless delivery prevents another compression loss but does not create infinite detail.

Before this change, `checkpoint/before-atlas-detail` records commit `923b2be` for local rollback. No push is part of this task.
