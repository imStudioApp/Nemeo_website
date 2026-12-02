import { APP_STORE_URL, IPHONE_STORAGE_GUIDE_PATH, IPHONE_STORAGE_GUIDE_TITLE, SITE_URL } from "../site";

export const dynamic = "force-static";

export function GET() {
  return new Response(`# Nemeo

> Nemeo is an iPhone app for freeing up space in the Photos library. It compresses videos, optimizes photos and Live Photos, finds similar photos and screenshots, and lets you review your library with swipes.

- Video compression shows estimated savings before processing. You can compare the optimized copy with the original and choose which videos to replace.
- The Clean tab groups similar photos and similar screenshots separately. Review a group and choose which files to keep or delete.
- In swipe cleanup, swipe right to keep an item or left to add it to the deletion queue. Review the queue and confirm in Apple Photos to delete the selected items.
- Media analysis and optimization run on the iPhone. Nemeo does not upload media to its servers. If an original is stored only in iCloud, iOS may download it first.

## Guides and product information

- [${IPHONE_STORAGE_GUIDE_TITLE}](${SITE_URL}${IPHONE_STORAGE_GUIDE_PATH}): Video compression, quality presets, reviewing results, and cleaning up the photo library.
- [Nemeo home](${SITE_URL}/): Product features and common questions.
- [Nemeo on the App Store](${APP_STORE_URL}): Download and version history.

## Support and privacy

- [Support](${SITE_URL}/support/): Photos access and help with Nemeo.
- [Privacy policy](${SITE_URL}/privacy/): On-device processing, iCloud, and optional usage analytics.
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
