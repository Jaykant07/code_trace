let selectedCode = "";

document.addEventListener("mouseup", () => {
  const selection = window.getSelection().toString().trim();
  if (selection.length > 10) {
    selectedCode = selection;
    chrome.storage.local.set({ selectedCode });
  }
});

// Listen for message from popup
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "showToast") {
    showToast(msg.message, msg.type, msg.link);
  }
});
