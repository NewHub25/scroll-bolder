chrome.runtime.onInstalled.addListener(function() {
    chrome.storage.sync.set({ boldScrollEnabled: false });
});

chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === 'getStorage') {
        chrome.storage.sync.get(['boldScrollEnabled'], function(result) {
            sendResponse({ enabled: result.boldScrollEnabled || false });
        });
        return true;
    }
});

chrome.tabs.onUpdated.addListener(function(tabId, changeInfo, tab) {
    if (changeInfo.status === 'complete') {
        chrome.storage.sync.get(['boldScrollEnabled'], function(result) {
            if (result.boldScrollEnabled) {
                chrome.tabs.sendMessage(tabId, {
                    action: 'toggleBoldScroll',
                    enabled: true
                });
            }
        });
    }
});
