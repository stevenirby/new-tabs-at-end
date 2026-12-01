const MAX_RETRIES = 10;
const BASE_DELAY_MS = 50;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function moveTabToEndAndFocus(tabId, attempt = 0) {
  try {
    const tab = await chrome.tabs.get(tabId);
    if (!tab || tab.pinned) {
      return;
    }

    const tabs = await chrome.tabs.query({ windowId: tab.windowId });
    const lastIndex = tabs.length - 1;

    if (lastIndex > 0 && tab.index !== lastIndex) {
      await chrome.tabs.move(tabId, { index: lastIndex });
    }

    if (!tab.active) {
      await chrome.tabs.update(tabId, { active: true });
    }
  } catch (err) {
    const message = err?.message || String(err);

    // Tab was closed before we could move/focus it — nothing to do.
    if (message.includes("No tab with id")) {
      return;
    }

    // Brave/Chromium locks the tab strip briefly during drags, animations,
    // or tab creation; retry with short backoff.
    if (
      attempt < MAX_RETRIES &&
      (message.includes("Tabs cannot be edited right now") ||
        message.includes("cannot be edited"))
    ) {
      await sleep(BASE_DELAY_MS * (attempt + 1));
      return moveTabToEndAndFocus(tabId, attempt + 1);
    }

    console.warn("[New Tabs at End] Could not move/focus tab:", tabId, message);
  }
}

chrome.tabs.onCreated.addListener((newTab) => {
  if (newTab?.id !== undefined) {
    moveTabToEndAndFocus(newTab.id);
  }
});
