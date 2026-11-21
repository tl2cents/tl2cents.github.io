# Evening Clouds / 暮云

Added on 2026-10-08 from the user's existing scenic lock-screen avatar, `assets/images/lock-landscape.jpg`. The original avatar stays unchanged. This is an additional wallpaper, not a replacement for the default 晴窗 wallpaper.

## Generation and fidelity

- Mode: built-in `image_gen`, reference-preserving image edit (`precise-object-edit`). No external paid API or super-resolution.
- Original reference: 460 × 460 JPEG with blue dusk sky, orange-gold clouds, a small crescent and two diagonal aircraft trails.
- Selected generated result: `exec-bebca122-489a-435c-a2fd-446d623b3dbc.png`, actual native output **1586 × 992**, not 4K.
- The original square scene is retained in a wider composition with sky/cloud continuation to its sides. Root and an independent reviewer confirmed the crescent, both diagonal trails, warm central-right cloud mass, blue sky and mauve shadows remain recognizable, with no obvious extension seam or extra objects.
- Detail is redrawn, not exact reconstruction of missing source pixels. The result is slightly brighter and more painterly than the compressed avatar. Native pixel count still limits extreme zoom.
- Exact prompt: `docs/evening-clouds-prompt.txt`.
- Generated PNG: `docs/atlas-refined-source/clouds.png` (1,693,412 bytes), excluded from Jekyll output with the rest of `docs/`.

## Delivery

All WebP files use `cwebp -lossless -m 6`. The full-size WebP decoded RGBA buffer is byte-for-byte identical to the generated PNG. Only the mobile and thumbnail variants are deliberately downscaled before lossless encoding.

| Asset | Dimensions | Bytes |
| --- | --- | --- |
| `assets/images/atlas-refined/clouds.webp` | 1586 × 992 | 1,253,586 |
| `assets/images/atlas-refined/clouds-mobile.webp` | 960 × 601 | 441,772 |
| `assets/images/atlas-refined/clouds-thumb.webp` | 320 × 201 | 59,894 |

The new internal ID is `clouds`; the visible bilingual title is 暮云 / Evening Clouds. The catalog uses only image plus title, without subtitles. This artwork has no added ambient animation or Pixi effect. Desktop crops use the balanced wide composition; phone positioning keeps the crescent and main warm cloud mass visible where the viewport permits. The existing lock avatar and other wallpapers remain unchanged by this art commit.
