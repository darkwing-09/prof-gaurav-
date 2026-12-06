# Hero portrait regeneration

The hero photo is a flat, frontal ID-card shot in a school blazer and tie. It reads
"student / job applicant", not "graphic designer". Fix = restyle wardrobe + lighting
while keeping Gaurav's face identical.

## Run it manually (Gemini / Google AI Studio)

1. Go to https://aistudio.google.com  →  pick model **Nano Banana Pro
   (gemini-3-pro-image)**. Nano Banana (gemini-2.5-flash-image) also works.
2. Attach: `ATTACH_gaurav_source.jpg`  (this folder — the cutout flattened onto white)
3. Paste: `PROMPT_1_designer_portrait.txt`   ← preferred, also relaxes the pose
   or     `PROMPT_2_conservative.txt`        ← safest for likeness, wardrobe+light only
4. Download the result and save it here as **`gemini_result.png`**, then tell Claude.

## Why the API route failed here
Both API keys authenticate fine (`x-goog-api-key`), text models respond, but every
image model returns HTTP 429 `limit: 0` on the free tier — image generation on the
Gemini API requires billing enabled on the AI Studio project. The AI Studio *web UI*
is not subject to that limit, which is why the manual route works.

## After the image lands
Claude will: cut the background out, re-grade it to the site palette, add the bottom
dispersion effect, and emit `gaurav_cutout.png` / `.webp` in `public/images/`.
