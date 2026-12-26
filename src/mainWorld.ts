/**
 * Runs in the page's own JavaScript context ("world": "MAIN"), not in the
 * isolated content-script world, so that YouTube's app can read the
 * navigation request we hand to it.
 *
 * For signed-in users, YouTube answers a page load of `/watch?v=ID` for a
 * Short with a 303 redirect back to `/shorts/ID`, so `location.href = ...`
 * no longer leaves the Shorts player. An in-page navigation (`yt-navigate`)
 * fetches the video through YouTube's internal API instead of loading a new
 * document, so it isn't redirected.
 */
import { OPEN_VIDEO_EVENT, isVideoId } from "./util/openVideo";

/** YouTube's app has finished its first page; before that it ignores `yt-navigate`. */
let appReady = false;
let pendingVideoId: string | null = null;

function navigateToVideo(videoId: string) {
    const url = `/watch?v=${videoId}`;
    const app = document.querySelector("ytd-app");
    if (!app) {
        location.href = url;
        return;
    }
    app.dispatchEvent(
        new CustomEvent("yt-navigate", {
            bubbles: true,
            composed: true,
            detail: {
                endpoint: {
                    commandMetadata: {
                        webCommandMetadata: {
                            url,
                            webPageType: "WEB_PAGE_TYPE_WATCH",
                            rootVe: 3832,
                        },
                    },
                    watchEndpoint: { videoId },
                },
            },
        }),
    );
}

document.addEventListener(OPEN_VIDEO_EVENT, (e) => {
    const videoId = (e as CustomEvent).detail;
    if (!isVideoId(videoId)) return;
    if (appReady) {
        navigateToVideo(videoId);
    } else {
        pendingVideoId = videoId;
    }
});

document.addEventListener("yt-navigate-finish", () => {
    appReady = true;
    if (pendingVideoId) {
        const videoId = pendingVideoId;
        pendingVideoId = null;
        navigateToVideo(videoId);
    }
});
