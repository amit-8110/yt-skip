const toggle = document.getElementById("toggle");

toggle.addEventListener("change", async () => {
    let [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    chrome.tabs.sendMessage(tab.id, {
        action: toggle.checked ? true : false
    });
});