chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "CHECK_GRAMMAR") {
    chrome.runtime.sendMessage({
      type: "OPEN_POPUP",
      text: msg.text
    });
  }
});
