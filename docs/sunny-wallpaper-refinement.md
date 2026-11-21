# Sunny wallpaper detail refinement

## Current brief

On 2026-10-07 the user removed the hard 4K target and asked for better clarity, richer crafted detail and less mushiness when enlarging the existing sunny wallpaper. The existing sunny composition and 2D painting direction remain the reference. No external super-resolution, interpolation enlargement, paid image API or 3D rendering is used.

## Selected artwork

The built-in `image_gen` tool edited the existing `assets/images/atlas/present.webp` reference. Selected result: `exec-4d5c154e-64c4-4452-bc62-eae38c8c28ad.png`, generated on 2026-10-07. Its actual native size is **1586 × 992**, the same aspect ratio and dimensions as the original. This is a detail redraw, not increased native pixel count or a lossless reconstruction of earlier missing information.

- Original generated PNG: `docs/cinema-wallpaper-source/sunny-refined.png`.
- Full-quality web asset: `assets/images/cinema-wallpaper/sunny-refined.webp`, encoded once from the generated PNG using lossless WebP with exact alpha/color preservation.
- Smaller web asset: `assets/images/cinema-wallpaper/sunny-refined-960.webp`, a 960-pixel-wide downscaled delivery derivative. It is encoded losslessly after that intentional resize.
- Exact generation prompt: `docs/cinema-wallpaper-refinement-prompt.txt`.

The original atlas files are not overwritten. Existing desktop/layered/3D routes can continue using their original assets. The selected refined image is used only by the current `/retro/wallpaper/` preview after visual and coordinate verification.

## Visual intent and limits

The refinement targets identifiable foreground leaf silhouettes, finer fern leaflets, coherent wood grain and joinery, curtain weave/hem, cat fur and paws, ceramic edges and distant roof lines. The scene remains a sunny painted illustration. Generated redrawing may introduce minor surface/brushwork differences; it is not pixel-identical content restoration.

The full-resolution DOM image is not blurred or transformed by the motion layer. Water/steam are separate local effects. Retaining a lossless master avoids introducing a second round of compression artifacts, but cannot make a 1586 × 992 image infinitely sharp under large magnification or on a much higher-resolution display. The full-quality WebP is larger than the older compressed atlas asset; this pass prioritizes the user's stated detail and fidelity requirement over aggressive recompression.
