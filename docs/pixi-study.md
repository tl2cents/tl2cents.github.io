# PixiJS study wallpaper

This prototype animates the existing `present` illustration with source-coordinate masks in one WebGL draw. It is a region-masked 2D treatment, not separated painted layers, depth reconstruction, or a 3D scene. The original atlas image files are unchanged.

The study animation now runs as an undisclosed easter egg on Sunlit Study.
The wallpaper picker has no animation switches, actions, instructions or status
announcements. The engine respects the saved off preference, system reduced
motion, document visibility and the desktop lock.

The lockscreen avatar is separately restored from the unchanged scenic JPEG in
the blog repository (`assets/images/profile-github.jpg`), copied locally as
`assets/images/lock-landscape.jpg`. It shows clouds and a crescent moon, not a
person. Other portraits and the blog repository are not modified.

## Build and integration

Run `npm ci`, `npm run build:pixi-study`, then the existing Jekyll build. The checked-in output is `assets/js/pixi-study.bundle.mjs`; no CDN or production npm dependency is required. PixiJS is pinned to 8.22.0 and esbuild to 0.28.2. The build uses a reviewed subset of that exact Pixi release; upgrading it requires reviewing the module paths and repeating GPU tests. The resulting notice file includes every bundled package, including the upstream MIT notice omitted by the published `@pixi/colord` tarball.

The desktop stylesheet includes `pixi-study.css` after the atlas styles. The
page defers `pixi-study-loader.js` after the atlas, wallpaper and desktop-lock
controllers, and passes its asset-version query from the loader to the bundle.

The loader exposes `window.TangPixiStudy`:

- `setEnabled(boolean)` saves `tang-pixi-study-v1` as `on` or `off`. The default is on.
- `getStatus()` returns `phase`, `enabled`, `active`, `reason`, `lampOn`, `availableActions`, and `canRetry`.
- `interact('lamp'|'water'|'breeze')` returns true only when an available action is accepted by a running, unlocked scene.
- `retry()` retries an engine failure. Network-import failures use an explicit version-preserving retry query, capped at three import attempts. Browser ESM failure caching otherwise prevents a real retry.

`tang:pixi-study-changed` carries the same status snapshot only when meaningful state changes. Its phases are `idle`, `loading`, `running`, `paused`, `fallback`, and `off`. Common reasons are `other-scene`, `locked`, `reduced-motion`, `motion-paused`, `hidden`, `artwork-loading`, `artwork-unavailable`, `load-failed`, `unsupported`, `context-lost`, and `render-failed`. These are internal integration states; they do not produce visible or screen-reader announcements.

## Rendering and interaction

The renderer wraps the connected, decoded atlas `HTMLImageElement` in an owned Pixi ImageSource. It never loads the image URL a second time. Cover geometry uses the image's actual transformed bounding box, natural dimensions, and computed object-position, in CSS pixels. A ResizeObserver handles same-profile resizing and lock-related layout changes. Portrait study crops chiefly expose the curtain and lamp; Water is omitted when the exact clipped lake-mask area is under .002 source-UV units.

Water uses conservative interior polygons and color gating, primarily for local shimmer; tap ripples are bounded to three instances and expire after 3.6 seconds. The curtain remains pinned near its top and frame with subpixel-to-one-source-pixel motion. Foliage motion excludes most brown branch and blue sky pixels. Hovering these regions gently modulates the local breeze; it does not move the camera or the whole illustration. Lamp interaction changes illumination near the shade and its table spill. These masks are an approximation and are not per-object segmentation.

One canvas, one private renderer, one texture, and one quad are used. There are no render-texture filter passes. Resolution is capped at 1.5 device pixels per CSS pixel and two million output pixels. The ticker is capped at 30 FPS for mobile/coarse pointers or 45 FPS otherwise. The private Pixi system ticker is stopped with the draw ticker when paused.

The canvas is pointer-transparent. Input is accepted only from unobscured desktop scenery; windows, the dock, header, form controls and lock are excluded. There are no picker actions or written interaction hints. The native image stays connected underneath and is shown immediately for pause, reduced motion, hidden documents, lock, disabled animation, failure or context loss. Native CSS ambience is suppressed for managed `present` so effects do not double or continue when the study animation is off. Other wallpapers retain their own behavior and never keep the study renderer alive. Evening Clouds has no ambient particles.

Factory creation is serialized and guarded by image/generation ownership. Switching scenes, locking, pausing, or changing image variants during import/init cannot attach a stale canvas. Canceled atlas crossfades are ordinary cancellation, not a permanent engine failure. GPU resources are destroyed when leaving the scene or disabling the prototype; explicit retry can recreate a lost context.

## Verification

`node --test tests/pixi-study-geometry.test.mjs` covers native crop mapping, transformed boxes, exact polygon clipping, and portrait action availability. The independent browser acceptance suite exercises a real Chrome WebGL context, before/after canvas frame pixels, native-image alignment at four viewports, no duplicate artwork fetch, pause/reduced motion/relock/visibility, imported-module failure and retry, unsupported WebGL, context loss, and scene-switch races. Hidden-page signaling may require a clearly labeled document-visibility override in headless Chrome; that does not replace real GPU rendering.

The integrated Chrome acceptance run on 2026-10-05 passed 21 checks, including context loss/recovery, a deliberately unavailable WebGL context, delayed-import cancellation, retry after a failed ESM fetch, touch input, and shielding interactions behind a workbench window. It tested 1280×900, 390×844, 320×568 and 844×390 in both themes, with equal scene/canvas bounds and no page overflow. Both portrait sizes exposed Lamp and Breeze; desktop and landscape also exposed Water. The unavailable-WebGL test denied only WebGL contexts on an isolated page; the native image and unrelated 2D canvas remained usable.

The actual renderer was WebGL2 through ANGLE Metal on Apple M5. Two real canvas captures 1.1 seconds apart changed 31,774 of 1,080,320 pixels, with mean maximum-channel difference 0.225/255. This demonstrates deliberately local GPU motion, rather than a counter or CSS-only animation. An eight-second preview was recorded. The engine measured 291,507 bytes raw and 83,754 bytes gzip. These are local observations, not a hardware-independent performance guarantee.

The run's artifacts were saved under `/private/tmp/tanglee-pixi-study.LLh7ET/final-ccbde5b/` (`report.json` and `pixi-study-preview.webm`). Headless Chrome's hidden-document case used an explicitly injected visibility signal because that environment kept its pages visible. Playwright WebKit was not installed, so Safari/WebKit is unverified. Unsupported devices receive the unchanged native image.

The complete regression suite passed 102 checks with two pre-existing optional
Sage/live-API checks skipped; the built-page desktop workflow also passed at all
four sizes. Rebuilding the pinned bundle reproduced the same output bytes.
Locked-entry Lighthouse measured desktop performance 99/accessibility 100
(LCP 1.0 seconds), and simulated mobile 87/100 (LCP 3.8 seconds), with CLS and
TBT both zero. Neither locked-entry run requested the Pixi bundle. These are
local no-store load measurements, not animation FPS; the mobile LCP target of
2.5 seconds remains unmet.

## Primary references

- [PixiJS renderers](https://pixijs.com/8.x/guides/components/renderers)
- [PixiJS custom mesh and shader example](https://pixijs.com/8.x/guides/components/scene-objects/mesh)
- [Texture ownership and ImageSource](https://pixijs.com/8.x/guides/components/textures)
- [Ticker and render loop](https://pixijs.com/8.x/guides/concepts/render-loop)
- [Colord upstream MIT notice](https://github.com/omgovich/colord/blob/master/LICENSE.md)
