# Wallpaper artwork and shell

The current desktop uses Wallpapers / 壁纸 as a picker for eight backgrounds.
Evening Clouds is the default for fresh visits, invalid preferences and recovery.
Valid saved choices are retained. The window ID remains `world`, and the internal
scene IDs remain stable for stored preferences and existing animation hooks.

| Internal ID | Chinese name | English name |
| --- | --- | --- |
| `clouds` | 暮云 | Evening Clouds |
| `present` | 晴窗 | Sunlit Study |
| `future` | 光庭 | Glass Garden |
| `republic` | 林光 | Forest Light |
| `tang` | 远山 | Distant Peaks |
| `mingqing` | 水巷 | Water Lane |
| `ice` | 雪原 | Snowfield |
| `chaos` | 星海 | Starfield |

Patina Riverbank (`bronze`) is retired. A saved
current or legacy bronze selection falls back to Evening Clouds before legacy
year-based migration. A valid current selection still takes precedence over
an older legacy selection.

Wallpaper choices show a thumbnail and name.

## Assets and motion

Forest Light, Distant Peaks and Water Lane use vibrant atmospheric watercolors.
Snowfield and Starfield use minimal fine-art illustrations, with no pixelated
image rendering. These five redesigned scenes have no ambient particles.
Evening Clouds, Sunlit Study and Glass Garden keep their existing artwork and
responsive compositions. `scene-atlas.js` retains the existing image loading,
lazy thumbnails, bounded crossfades, image fallback/retry and remaining
ambient-effect layers.
OS reduced-motion preferences and hidden documents stop motion.

Sunlit Study keeps its existing motion and direct backdrop interactions as an
undisclosed easter egg. The wallpaper picker contains no motion switches,
actions, instructions or status announcements; its old controls script is no
longer loaded. The engine still respects a previously saved off preference,
OS reduced motion, document visibility and desktop lock.
Evening Clouds is static, with no particles or study renderer. A fresh visit
does not load the study renderer; it loads only when Sunlit Study is selected
and its existing animation safeguards allow it.

The early bootstrap loads one high-priority responsive image and hands the same
image node to the runtime. Failed portrait
assets try the desktop version, then a static fallback. The picker can retry.

Each scene definition has an `assetDirectory`. The retained `clouds`, `present`
and `future` scenes use `assets/images/atlas-refined/`; redesigned `republic`,
`tang`, `mingqing`, `ice` and `chaos` use `assets/images/atlas-minimal/`. The early
bootstrap has the same directory and crop map as the runtime, so both adopt one
identical initial image URL, including with a nonempty Jekyll base URL.

Within each directory, `{id}.webp` is the native image,
`{id}-mobile.webp` is the 960-pixel-wide delivery derivative, and
`{id}-thumb.webp` is a separate 320-pixel-wide gallery thumbnail. The gallery
loads thumbnails lazily; the scene and initial preload only use native/mobile
images. All variants use lossless WebP encoding after any intentional downsize.
Native dimensions come from the actual generated artwork, without enlargement
or a fixed 4K claim. Original generated PNGs and provenance are archived in
the matching `docs/atlas-refined-source/` or `docs/atlas-minimal-source/` archive.

Earlier atlas generation prompts and source filenames are recorded in
`scene-atlas-prompts.json`.

## Desktop behavior

`scene-shell.js` handles appearance, OS motion preferences and fixed Dock navigation.
Keyboard navigation follows HTML order, including when the Dock scrolls on phones.
See `desktop-world.md` for current API, storage and verification details.
