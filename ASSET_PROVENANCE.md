# Asset provenance

## Google and SMathHacks 2026 gallery

The supplied `Google_2015_logo.svg.png` is used unchanged as `assets/sponsors/google.png` in both sponsor areas. The fourth gallery image, `assets/gallery/smathhacks-photo-frame.webp`, is a 1280 × 1920 web export of the supplied `IMG_2287.JPG`. The viewer shows the full portrait.

## NC IDEA ENGAGE — December 12, 2026

`assets/sponsors/nc-idea-engage.svg` is the supplied `NCIDEA-ENGAGE-logo.svg` sponsor mark, used unchanged in the homepage introduction and sponsor board.

## Past event logos — November 3, 2026

`assets/past-events/logos/` holds the official 2021–2026 event logos, taken from the original Past Events archive (https://smathhacks.ncssm.edu/past-events) and, for 2026, the 2026 event site header. Exports are trimmed to their alpha bounds, capped at 720 px wide, and encoded as WebP; artwork, lettering, and colors are unchanged. Each year's section wears its own site's background: `assets/past-events/backgrounds/smathhacks-2026.webp` (wave), `smathhacks-2025.webp` (space), and `smathhacks-2024.webp` (purple mountains) are uncropped WebP exports of those sites' hero images, at most 1600 px wide. They fade into a solid base color sampled from each image, under a tint for text contrast. 2023 uses `#010101`. The 2025 mark gets a CSS-only white halo so it reads against the space image. Theme names come from each year's Tracks page or Devpost listing (2026 Under the Sea, 2025 Space & Aeronautics, 2024 Environment, 2022 Entrepreneurship); 2023 shows its tagline because no theme was published, and no 2020 logo exists in the archive.

## Past Events hero photo — November 3, 2026

`assets/past-events/unihacks-2023-photo-frame.webp` is the supplied UniHacks 2023 group photo with the social-media photo frame. It is cropped from 2000 × 1333 to the group (a 1600 × 1067 region that trims the ceiling), resized to 1200 × 800, and encoded as WebP. It is not retouched or generated. It replaces the staircase photo at the top of Past Events, which still appears on the corkboard and in the 2026 carousel.

## Participation photos — November 3, 2026

`assets/gallery/virtual-workshop.webp` is the supplied workshop photo (a presenter with campuses and remote participants on Zoom behind her), resized from 2000 × 1333 to 1200 × 800 and encoded as WebP. It is not cropped, retouched, or generated. It sits under the Virtual option in "How to join". `assets/gallery/in-person-hardware.webp` is the supplied photo of two participants wiring a microcontroller, handled the same way, and sits under In person.

## Cursors and Explore leaf — November 3, 2026

`assets/cursors/arrow.svg` and `hand.svg` are original editable vector drawings in conventional cursor shapes, so their meaning is familiar: an arrow everywhere, and a pointing hand over links and controls. Both are cream with a dark `#2E1206` outline and a white halo, so they read on the cream page, the green hillside, and the dark Past Events panels alike. A small pink five-petal bloom carries the event theme. Hotspots are the arrow tip (3, 2) and the fingertip (12, 2). The 32 × 32 PNG fallbacks were rendered from the SVGs in headless Chrome. These replace the earlier leaf cursors. `assets/icons/explore-leaf.svg` is a monochrome leaf mask that CSS fills with the text color for the Explore menu marker. No image generation or external artwork was used.

## Painted trail surface — November 2, 2026

`assets/hillside/terrain/trail-earth-gouache.webp` is a new pale sandy gouache material generated with the built-in image-generation tool. The existing `near-bank-ground.webp` was used only as a painting-style reference. The exact prompt, source filename, and export settings are recorded in `assets/hillside/terrain/trail-earth-generation.json`; the original generated PNG remains in the recorded local source location. The delivery image is resized to 768 × 768 and encoded as WebP. The SVG trail and clearings remain responsive code geometry, with a shared material pattern, translucent earthy shoulders, and unoutlined grass tips. No existing terrain or supplied artwork was repainted.

## User-supplied shopping cart stickers — November 2, 2026

`assets/stickers/shopping-cart-peach.png` and `shopping-cart-coral.png` are byte-for-byte copies of the supplied `BITSandBites_H27_cartcomp_v02.png` and `BITSandBites_H27_cartcomp_v03.png`. They replace the fruit pair beside the FAQs. Inline SVG viewboxes frame the existing alpha bounds with four pixels of clearance; CSS sizes and rotates the two stickers. No generation, repainting, or background removal was applied, and the supplied originals remain unchanged.

## Hanging scrapbook — November 2, 2026

The hanging corkboard near the introduction uses the supplied `DSC04661.JPG` and `IMG_2181.JPG`, exported as `assets/gallery/closing-ceremony-2026.webp` and `assets/gallery/smathhacks-staircase.webp`. `work/production/prepare_memory_board.mjs` preserves the full image composition, limits runtime dimensions to 1920 pixels, and removes embedded metadata. The photographs are not cropped, retouched, or generated; supplied originals remain untouched. The cord, frame, pins, and cork-grain SVG are original code-native artwork. Both prints link to their larger local images.

## User-supplied food stickers — November 2, 2026

The dragonfruit, apple half, and cupcake under `assets/stickers/` are byte-for-byte copies of the supplied `BITSandBITES_H27_StickerSheet_extras_03.png`, `BITSandBITES_H27_StickerSheet_extras_04.png`, and `BITSandBITES_H27_StickerSheet_extras.png`, respectively. No generation, repainting, or background removal was applied. Inline SVG viewboxes frame the existing alpha bounds with four pixels of clearance; CSS controls display size and rotation. Decorations are hidden from assistive technology and cannot intercept clicks. Original source files remain unchanged.

> Paths below (`work/`, `Logo/`, `.removed-generated/`, `assets/mvp/manifests/`, master PNGs, etc.) refer to production sources that are kept outside this repository. Only the web-ready runtime assets are committed.

- **Event identity:** original `Logo/` SVG and PNG artwork supplied in this project; unchanged. The page uses the supplied full-color SVG, including its original lettering and colors.
- **Characters:** original `BITSandBITES_H2_FINALLINEUP_V03.png`, credited on the supplied sheet to Joyce Chan; source unchanged. Character identities and descriptions come from `characters.md`.
- **Cleanup:** `work/production/prepare_characters.py` records measured lineup-space masks, exterior-white removal, protected eye/teeth highlights, ankle/cable separation, exterior antialias unmatting, separated arm masks, repair patches, blink overlays, and normalized joints. Transparent original-resolution PNGs are retained. WebP delivery copies are lossless, with no downsampling.
- **Environment and props:** individually drawn in native SVG with editable paths and approved fills. Construction source is `work/production/draw_assets.py`; exports live under `assets/mvp/environment/` and `assets/mvp/props/`. There are no generated full-scene production backgrounds, baked-in mascots, logos, or UI text.
- **Original MVP / landmark revision 1:** no generative image model was used for those assets; revision 2 generation is documented below. The SVG authoring and measured extraction scripts are the editable production sources.
- **Palette:** verified from the supplied Word document: forest `#386641`, leaf `#6A994E`, lime `#A7C957`, pale leaf `#CDD993`, cream `#F8F4EA`, peach `#E5C0AE`, dusty pink `#D7988C`. New linework uses the original artwork's warm brown family, `#652713`.
- **Fonts:** Fraunces, Nunito, and Caveat (variable weights) are self-hosted Latin-subset WOFF2 files retrieved from Google Fonts. Their SIL Open Font Licenses are included in `assets/fonts/`. No remote font connection is needed by the page.
- **Design references:** principles in the supplied specification guided composition. No artwork, text, or event facts were copied from the reference sites.
- **Prior work:** original rejected scene posters and earlier character attempts remain under `.removed-generated/`; they are excluded from all runtime asset bindings.

## NCSSM landmark extension — October 29, 2026

- **Original derivative drawings:** `work/production/draw_landmarks.py` authors 23 registered SVG landmark pieces, four assembled gallery previews, and three separately exported terrain surfaces. No image generation or photographic pixels are used in production artwork. Master canvases, structural registration, effect ownership, ground presets, and terrain sources are in `assets/mvp/manifests/landmarks.json`. Original supplied brand artwork remains unchanged.
- **Sphere:** supplied `ncssm/ncssm school thing.jpg`, inspected before drawing. The curved support, exposed right-hand orb, diagonal bands, and plinth informed NC01–NC05. NC05s is the independently exported contact shadow.
- **Watts:** the specified [Wikimedia facade photograph](https://upload.wikimedia.org/wikipedia/commons/1/1b/2008-07-04_NCSSM_Watts.jpg), inspected before drawing. Local reference copies: `work/references/watts.jpg` and `watts-study.jpg`. The supplied Durham-campus/Bryan view was not substituted. NC10–NC15 retain the roof, cupola, facade rhythm, and three-arch portico; repetitive details are simplified.
- **Barn reference gate resolved:** the [linked opening article](https://burkedevinc.com/2023/06/14/congratulations-ncssm-morganton-campus-on-the-opening-of-the-barn/) embeds [BHHSBR-NCSSM — The Barn](https://www.youtube.com/watch?v=CRZS-Hfqa_4). Inspected its exterior at **00:12–00:16** for the curved roof, pale upper front, brick base, high single window, and glazed doorway, plus **03:36–03:42** for the side windows and glazed porch. Evidence: `barn-storyboard-0.jpg`, `barn-storyboard-12.jpg`, and `barn-storyboard-13.jpg` in `work/references/`. These are reference-only thumbnails from the tour, never production backgrounds. NC20–NC25 are an original simplified drawing from these views.
- **Tetragranny:** [Warren LeMay’s requested Flickr photograph, 48954440778](https://www.flickr.com/photos/warrenlemay/48954440778), inspected at its original linked image URL. Reference-only copy: `work/references/tetragranny.jpg`. NC30–NC34 preserve open tubular geometry and the visible overlapping center. No Gnomon substitution or pending-identification note applies.
- **Optional water tower:** deliberately omitted to keep the four requested anchors readable.
- **References remain private/local:** photographs are displayed only beside the derivative drawings in the local production workbench. No external runtime image requests or public deployment were introduced.

## Landmark revision 2 — illustrated masters

The user rejected revision 1 for both style and landmark resemblance. Revision 2 supersedes its visible production art. The previous SVGs and `work/asset-gallery/landmarks-v1.html` remain available for comparison.

- Four new transparent PNG illustrations were made with the **built-in imagegen tool**, using the same inspected landmark photographs and the original supplied mascot lineup as geometry/style references. Original generated PNGs are saved unchanged under `assets/mvp/environment/landmarks/revision-2/`: `sphere-master.png`, `watts-master.png`, `barn-master.png`, and `tetragranny-master.png`.
- The exact shared prompts, subject suffixes, reference inputs, source output filenames, and Watts extraction follow-up are retained in `revision-2/PROMPTS.md`. The unselected initial Watts variant is preserved as `watts-with-halo.png`. Actual browser rendering and PNG alpha measurements establish transparency; the tool's black-background preview can show RGB values belonging to transparent pixels.
- `work/production/prepare_landmark_layers_v2.py` does **not** paint, resample, or edit the raster masters. It authors editable registered SVG region masks for each structural component and aligns new vector window fills, orb reflection, and tube trace to the new artwork. The scene assembles these independent components; it does not consume a flattened event scene or a backdrop containing mascots.
- The revised masters are raster illustrations, not fully editable native vector drawings. Editable geometry lives in the SVG region masks, registration matrices, and vector effects. `revision-2/registration.json` records source pixel sizes, measured opaque bounds, source-to-canvas transforms, and contact baselines.
- Supplied brand originals remain unchanged. No public publishing or deployment was performed.


## Bits & Bites props — section 16

Fourteen new original prop illustrations were created with the **built-in imagegen tool**, one object per output, using the supplied `BITSandBITES_H2_FINALLINEUP_V03.png` only as the style reference. Its original bytes and the supplied logo assets remain untouched. The new objects are the harvest crate, leaf solar charger, drip irrigation pump, compost monitor, toast breadboard, vine cable spool, component drawers, waffle keyboard, cookie controller, snack rover, pixel pinwheel, bubble-tea battery, recipe-card printer, and fruit-circuit gate.

- Original transparent raster PNGs are retained unchanged in `assets/mvp/props/bits-and-bites/masters/`. Exact generation prompts, output filenames, the five-row toast correction, and the 4-by-6 keyboard correction are recorded in `work/production/bb-generation-record.json`. These objects do not use remote photos or stock illustrations.
- `prepare_bb_objects.py` authors SVG region masks, source-to-canvas registration, measured pivots, separate vector shadows/state fills, and seven repair patches behind moving artwork. It does not repaint the raster masters. The resulting 93 pieces are independently exported; the scene assembles appropriately sized cropped WebPs rather than loading full-resolution masters.
- The masters are raster illustrations, not native editable vectors. Editable construction is the SVG mask geometry, repair/effect paths, registration metadata, and `bb-props.js` motion assembly. PNG exports are saved both cropped and on the full registration canvas.
- `exports/bits-and-bites/` and its ZIP contain fourteen whole images, 93 cropped pieces, 93 registered pieces, per-object contact sheets, motion-state demonstrations, and assembled captures. Crop origins are verified by byte-for-byte reconstruction against registered PNGs; whole exports match master checksums.
- Four existing NCSSM landmarks remain in their separate library. Total completed object designs: 18. No optional water tower was produced. No public deployment or external service was introduced.


### User-supplied breadboard replacement

The current BB05 toast breadboard uses the user's `/Users/alin08/Downloads/toast-breadboard.png` in place of the generated version. The supplied 720 × 480 RGBA PNG is copied byte-for-byte to `assets/mvp/props/bits-and-bites/masters/toast-breadboard.png` and to its whole-object export. No image generation or repainting was applied. Its six registered pieces, source-to-canvas matrix, indicator position, gallery/delivery image, and export bundle are rebuilt from that exact file. `work/production/bb05-user-revision.json` records the source checksum. The former generated master remains in `assets/mvp/props/bits-and-bites/revisions/toast-breadboard-generated.png` for provenance. Other approved object and landmark artwork is unchanged.


## Supporting pages — November 2, 2026

The four supporting pages carry forward content and public document links from the existing SMathHacks website: [Tracks & Prizes](https://smathhacks.ncssm.edu/tracks-prizes), [Resources](https://smathhacks.ncssm.edu/resources), [Entrepreneurship in NC](https://smathhacks.ncssm.edu/entrepreneurship-in-nc), and [Past Events](https://smathhacks.ncssm.edu/past-events). The 2026 winners come from the old homepage. Program and grant links were checked against the official [Colopy Entrepreneurship](https://entrepreneurship.ncssm.edu/) and [Grants & Resources](https://entrepreneurship.ncssm.edu/grants-resources) pages. No 2027 prize or judging promises were inferred from the old site.

Eight existing program photos are served locally as `assets/entrepreneurship/program-02.webp` through `program-09.webp`. They retain their original compositions and are converted to WebP for delivery; EXIF orientation is applied and embedded metadata is not retained. Source URLs and dimensions are recorded in `work/verification/support-pages/photo-sources.json`; the old baked-in title banner is not used. Supporting-page illustrations and the 2026 scrapbook reuse the site's existing supplied/approved assets. No new generated imagery or public deployment was introduced.

The full original Past Events carousel collection is also preserved locally: 28 photos from 2025, 27 from 2024, 25 from 2023, and 10 from 2022. `archive-photos.json` records each original source URL, year, campus caption where one was provided, delivery path, and dimensions. `work/production/import_archive_photos.py` converts these photos to WebP with a maximum 1280-pixel edge, applies EXIF orientation, and omits metadata. The compositions are preserved without retouching. Expandable albums keep these 90 photos accessible without making the initial archive page excessively long.
