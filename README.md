# New Tabs at End

A lightweight Manifest V3 browser extension for **Brave**, **Chrome**, and other Chromium-based browsers that forces newly opened tabs to open at the very end of the tab strip instead of immediately next to the active tab.

## Why?

Chromium browsers open links in new tabs adjacent to the current tab by default and provide no native setting to change this. Older extensions often break in newer Brave/Chromium versions because they call `chrome.tabs.move` without handling Manifest V3 promise rejections or transient tab-strip locks (`Tabs cannot be edited right now`).

This extension:
- Uses **Manifest V3** with a minimal event-driven service worker (`background.js`).
- Computes the exact target index (`tabs.length - 1`) in the tab's window and skips pinned tabs or tabs already at the end.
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
