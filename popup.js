document.getElementById('open-chatgpt').addEventListener('click', () => {
  chrome.tabs.query({ url: "*://chatgpt.com/*" }, (tabs) => {
    if (tabs.length > 0) {
      chrome.tabs.update(tabs[0].id, { active: true });
    } else {
      chrome.tabs.create({ url: "https://chatgpt.com/" });
    }
  });
});

function getPopupRetryDelay(attempt, baseMs = 500) {
  const step = Math.max(0, Math.min(Number(attempt) || 0, 5));
  return Math.round(baseMs * Math.pow(1.8, step));
}
