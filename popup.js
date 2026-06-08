let enabled = true;

document.getElementById("toggle").addEventListener("click", () => {
  enabled = !enabled;

  chrome.storage.local.set({ enabled });
});