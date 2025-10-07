chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "checkCode") {
    const query = encodeURIComponent(message.code.slice(0, 100));
    const searchUrl = `https://www.google.com/search?q="${query}"`;
    chrome.tabs.create({ url: searchUrl });
  }
});
