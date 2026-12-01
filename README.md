# New Tabs at End

A lightweight Manifest V3 browser extension for **Brave**, **Chrome**, and other Chromium-based browsers that forces newly opened tabs to open at the very end of the tab strip and immediately focuses them.

## Why?

Chromium browsers open links in new tabs adjacent to the current tab (and in the background) by default, with no native setting to change this. Older extensions often break in newer Brave/Chromium versions because they call `chrome.tabs.move` without handling Manifest V3 promise rejections or transient tab-strip locks (`Tabs cannot be edited right now`).

This extension:
- Uses **Manifest V3** with a minimal event-driven service worker (`background.js`).
- Moves newly created tabs to the exact end of the window (`tabs.length - 1`) and immediately activates/focuses them (skipping pinned tabs).
- Automatically retries with short backoff if Brave/Chromium momentarily locks the tab strip during creation, dragging, or animations.
- Requests only the `"tabs"` permission—no tracking, no network requests, no bloat.

## Install Locally (Unpacked)

1. Clone this repository:
   ```bash
   git clone https://github.com/stevenirby/new-tabs-at-end.git
   ```
2. Open `brave://extensions/` (or `chrome://extensions/`).
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the cloned `new-tabs-at-end` folder.
5. *(Optional)* Click **Details** and enable **Allow in Private** / **Allow in Incognito** if you want it active in private windows.

## License

MIT
