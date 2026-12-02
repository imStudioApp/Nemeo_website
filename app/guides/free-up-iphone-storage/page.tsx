import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InfoPage } from "../../_components/InfoPage";
import { APP_STORE_URL, IPHONE_STORAGE_GUIDE_PATH, IPHONE_STORAGE_GUIDE_TITLE, SITE_URL } from "../../site";
import selectScreenshot from "./choose-quality.webp";
import reviewScreenshot from "./review-result.webp";

const intro = "If videos are filling up your iPhone, compress the ones you want to keep. Nemeo shows an estimated file size before processing and lets you compare the smaller copy with the original before you replace it.";

export const metadata: Metadata = {
  title: `${IPHONE_STORAGE_GUIDE_TITLE} | Nemeo`,
  description: "Free up iPhone storage by compressing large videos on your device. Choose a quality, check the result, and review similar photos or clean up with swipes.",
  alternates: { canonical: `${SITE_URL}${IPHONE_STORAGE_GUIDE_PATH}` },
};

export default function IPhoneStorageGuide() {
  return (
    <InfoPage
      className="storage-guide"
      eyebrow="iPhone storage guide"
      title={IPHONE_STORAGE_GUIDE_TITLE}
      intro={intro}
      sections={[
        {
          title: "Check what’s taking up space",
          content: <>
            <p>Open <strong>Settings → General → iPhone Storage</strong> and check how much space Photos uses. If you have long clips, screen recordings, or high-resolution videos you still want to watch, start with the largest files. <a href="https://support.apple.com/en-us/108429">Apple’s guide to iPhone storage</a></p>
            <p>Compression creates a smaller copy, so it needs some free space while it works. If your iPhone is nearly full, try one video at a time or remove a download you can recover first.</p>
          </>,
        },
        {
          title: "Compress videos with Nemeo",
          content: <>
            <ol>
              <li><strong>Select your videos.</strong> In Nemeo, open <strong>Videos</strong> from <strong>Optimization</strong> and allow Photos access when prompted. The largest videos appear first by default.</li>
              <li><strong>Choose a quality.</strong> Tap <strong>Optimize</strong>. Choose <strong>Original+</strong> to keep the original resolution, <strong>Standard</strong> for up to 1080p, or <strong>Compact</strong> for up to 720p. Check the estimated size and tap <strong>Continue</strong> to start.</li>
              <li><strong>Compare the result.</strong> In <strong>Review result</strong>, check the original and optimized sizes. Open the video preview and press and hold the video to see the original at the same point. Watch a section with motion and check the sound before deciding.</li>
              <li><strong>Replace the videos you’re happy with.</strong> Leave those results selected and tap <strong>Replace</strong>. Nemeo replaces selected originals only after the optimized copies are saved. Deselect any video whose original you want to keep.</li>
            </ol>
            <figure className="storage-guide-example">
              <div className="storage-guide-screens">
                <Image src={selectScreenshot} alt="Nemeo’s Choose quality screen showing estimated sizes for Original+, Standard, and Compact" sizes="(max-width: 420px) 42vw, 190px" />
                <Image src={reviewScreenshot} alt="Nemeo’s Review result screen showing a 327.8 MB video compressed to 25.2 MB with Standard quality" sizes="(max-width: 420px) 42vw, 190px" />
              </div>
              <figcaption>In this example, a 327.8 MB video came out at 25.2 MB with Standard quality. The estimated size shown before compression can differ from the final size.</figcaption>
            </figure>
          </>,
        },
        {
          title: "Clean up similar photos and screenshots",
          content: <>
            <p>In <strong>Clean</strong>, Nemeo groups similar photos and similar screenshots separately. Open a group, compare the images, and select the ones you no longer need. This is handy for several takes of the same scene or repeated screenshots.</p>
            <p>To review items yourself, choose photos, videos, screenshots, or an album. Swipe right to keep an item or left to add it to <strong>To Delete</strong>. Open the queue, check your selections, then delete and confirm in the iOS Photos prompt.</p>
            <p>Deleted items generally stay in <strong>Recently Deleted</strong> for 30 days. If you use iCloud Photos, deletions sync to your other devices. <a href="https://support.apple.com/en-us/104967">Apple’s guide to deleting and recovering photos and videos</a></p>
          </>,
        },
        {
          title: "Where processing happens",
          content: <>
            <p>Nemeo analyzes and optimizes videos, photos, and Live Photos on your iPhone. Nemeo does not upload your media to its servers. If an original is stored only in iCloud, iOS may need to download it before processing. <Link href="/privacy">Nemeo’s privacy policy</Link></p>
            <p><a href={APP_STORE_URL}>Download Nemeo on the App Store</a></p>
          </>,
        },
      ]}
    />
  );
}
