/**
 * Event the content script (isolated world) sends to `mainWorld.ts` (page
 * world) to open a video in the normal player. Its `detail` is the video ID,
 * a plain string, which can cross between the two worlds in every browser.
 */
export const OPEN_VIDEO_EVENT = "youtube-shorts-block:open-video";

export function isVideoId(value: unknown): value is string {
    return typeof value === "string" && /^[\w-]{11}$/.test(value);
}
