# Refined nature wallpaper collection

## Final brief

On 2026-10-08 the user asked to default to 暮云, keep 晴窗 and 光庭, simplify two wallpapers, and redesign three more. The direction evolved from graphite to watercolor, then to distinct full-frame landscapes suitable as wallpaper. The user explicitly retained the warm turquoise/gold bridge image and rejected book/lantern close-ups.

Design read: targeted wallpaper redesign for visitors to an academic personal desktop, preserving all interface structure. Native CSS/Jekyll stays unchanged; no new framework, fonts or dependencies. DESIGN_VARIANCE: 6, MOTION_INTENSITY: 2; VISUAL_DENSITY: 3 for the watercolors, 1 for snow/sea. The design-taste review separates composition, palette and atmosphere rather than applying one reference style mechanically.

## Active five replacements

| ID / title | Art direction | Plausibility and crop review |
| --- | --- | --- |
| republic / 林光 / Forest Light | Jade/sage woodland watercolor, clear stream and luminous clearing | Rooted trees, continuous terrain/water, plausible upper-left sunlight; phone crop keeps the stream corridor. |
| tang / 远山 / Distant Peaks | Blue-violet/slate layered ridges with pale pink dawn haze | Consistent atmospheric depth and natural overlapping ridges; no foreground object that can be cut apart. |
| mingqing / 水巷 / Water Lane | The exact user-selected warm turquoise/gold watercolor bridge | Source PNG SHA256 is 559ab856a3097324c8865f8c987317205f59f35af3c270a9102c618aaa74a910, identical to the uploaded attachment. No further redraw. |
| ice / 雪原 / Snowfield | Simple blue-white snow ridges and pale sky | Solitary tree removed; no substitute props, vegetation or footprints. |
| chaos / 星海 / Starfield | Near-monochrome navy sea and three faint stars | Strong star-reflection column and oversized flare removed; dim, even ambient ripples remain. |

暮云 / Evening Clouds is the default for fresh visits, invalid/retired data and explicit recovery. Valid saved choices are honored. 暮云, 晴窗 and 光庭 retain all nine pre-existing full/mobile/thumbnail assets byte-for-byte. 晴窗 retains its hidden direct-scene effect and existing pause/accessibility safeguards. The five replacements have no particles, pixelation or sunny Pixi canvas; picker titles remain the only card text.

## Sources and delivery

Built-in image_gen generated the artwork. Forest/mountains are newly composed watercolor landscapes. Bridge is reused exactly from the user's selected PNG; snow/sea are targeted corrections. No external paid API, 3D or post-generation enlargement. Native dimensions are recorded honestly in atlas-minimal-manifest.json, with no 4K claim.

- Selected PNGs: docs/atlas-minimal-source/{republic,tang,mingqing,ice,chaos}.png.
- Final prompts and rejected-candidate history: docs/atlas-watercolor-prompts.json.
- Initial graphite prompt history only: docs/atlas-minimal-prompts.json.
- Sizes, generation filenames and pixel checks: docs/atlas-minimal-manifest.json.
- Served full files: assets/images/atlas-minimal/{id}.webp.
- Mobile derivatives: {id}-mobile.webp (960 pixels wide); separate lazy thumbnails: {id}-thumb.webp (320 pixels wide).

All five full WebPs decode to exactly the same RGBA bytes as their source PNGs. Only mobile/thumbnail variants are intentionally downscaled before lossless encoding. The old detailed atlas and superseded drafts remain recoverable in Git history; they are not active wallpaper selections.

## Scoped preflight

Root and an independent reviewer checked the final landscapes for wallpaper composition, reasonable lighting/terrain, distinction across choices and phone-crop usefulness. The uploaded bridge is deliberately not recolored or restyled. Forest is more detailed than mountains but still reads as a coherent natural scene, not an isolated object vignette.

The artwork has no embedded labels or watermarks. The matching desktop and
phone preview report is in the history snapshot.
