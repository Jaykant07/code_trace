document.addEventListener("DOMContentLoaded", async () => {
  const checkBtn = document.getElementById("checkBtn");

  checkBtn.addEventListener("click", async () => {
    const data = await chrome.storage.local.get("selectedCode");
    const code = data.selectedCode;

    if (!code) {
      sendToastToPage(
        "❌ No code selected. Please highlight code first.",
        "error"
      );
      return;
    }

    const query = encodeURIComponent(code.slice(0, 100));
    const googleUrl = `https://www.google.com/search?q="${query}"`;

    // Open search
    window.open(googleUrl, "_blank");

    sendToastToPage("🔍 Checking code originality online...", "info");
  });
});

// Helper: send toast message to the page
function sendToastToPage(message, type = "info", link = null) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, {
      action: "showToast",
      message,
      type,
      link,
    });
  });
}
