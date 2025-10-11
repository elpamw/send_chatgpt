chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "sendToChatGPT",
    title: "ChatGPTで選択テキストを開く",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === "sendToChatGPT" && info.selectionText) {
    const query = encodeURIComponent(info.selectionText.trim());
    const url = `https://chat.openai.com/?q=${query}`;

    // ChatGPTのタブをバックグラウンドで開く（現在のタブは維持）
    chrome.tabs.create({ url: url, active: false });
  }
});
