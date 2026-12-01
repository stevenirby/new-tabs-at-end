const MAX_RETRIES = 10;
const BASE_DELAY_MS = 50;
const FOCUS_VERIFY_DELAY_MS = 60;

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

    await chrome.tabs.update(tabId, { active: true });

    // Re-check briefly in case the browser's Cmd/Ctrl+click handler
    // re-asserts focus on the opener tab right after onCreated fires.
    await sleep(FOCUS_VERIFY_DELAY_MS);
    const verify = await chrome.tabs.get(tabId);
    if (verify && !verify.active) {
      await chrome.tabs.update(tabId, { active: true });
    }
  } catch (err) {
    const message = err?.message || String(err);

    if (message.includes("No tab with id")) {
      return;
    }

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
