# Wallpapers and desktop preferences

The Wallpapers / 壁纸 window uses the stable ID `world` in the desktop at
`/retro/desktop/`, also shown inside the studio at `/retro/`. Its eight wallpapers
are Evening Clouds, Sunlit Study,
Glass Garden, Forest Light, Distant Peaks, Water Lane, Snowfield and Starfield.
Evening Clouds is the default. Valid saved choices retain their stable IDs.

## Runtime

`scene-atlas.js` owns image loading, lazy gallery thumbnails, crossfades,
responsive composition, fallback/retry and ambient motion. `desktop-world.js`
owns selection and the shared English/Chinese locale.

`TangWorld.select(id)` selects and saves a wallpaper. `travel(id)` and
`recover()` remain compatibility aliases for selecting a wallpaper and the
default wallpaper (`clouds`). `getState()` returns `{ era }`. `getLanguage()` and
`setLanguage("en" | "zh")` drive the global locale. Selection dispatches
`tang:world-changed`; locale changes dispatch `tang:world-language-changed`.

The selected ID is saved under `tang-wallpaper-v1`. Existing valid
`tang-os-world-v1` preferences are read only for migration. The early image
bootstrap applies the same validation before loading one high-priority image.
Missing or invalid preferences fall back to Evening Clouds. Retired `bronze`
values also fall back to Evening Clouds before legacy future-year migration;
valid current selections still take precedence over legacy state. Stored
arbitrary values never become asset paths. English is the fresh language
default; the existing global language preference is preserved.

The scene definition selects `atlas-refined` for the retained clouds, study and
glass-garden artwork, or `atlas-minimal` for the five redesigned scenes. Bootstrap
and runtime use matching directory/crop maps. Thumbnails remain separate lazy
requests. Sunlit Study's hidden renderer is unchanged and does not load for the
default cloud scene. See `scene-atlas.md` for the catalog and motion behavior.

## Desktop settings and fixed dock

Control Center handles appearance choices and desktop locking. The desktop
opens locked in each new session. The Dock follows HTML order. Animations
respect the system reduced-motion setting and pause in hidden documents.

Left/right arrows wrap in HTML order. Home and End reach its edges. Keyboard
focus scrolls each app into view on mobile. The desktop pattern lock and external
lock-game project link are separate. Terminal uses locally bundled xterm.js and
the browser command engine.

## Checks

- `tests/desktop-world.test.cjs`: wallpaper preference validation and migration.
- `tests/dock-order.test.cjs`: fixed current app order and ignored legacy ordering.
- `tests/desktop-settings.test.cjs`: minimal settings, appearance, OS motion and first paint.
- `tests/scene-atlas.test.cjs`: all sixteen images, crops, stale loads, fallback/retry and motion.
- `tests/scene-first-paint.test.cjs`: one early image and bootstrap handoff.
- `node tests/desktop-world-browser.cjs`: integration against the local desktop preview.
