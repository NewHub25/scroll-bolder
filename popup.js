document.addEventListener('DOMContentLoaded', function() {
    const checkbox = document.getElementById('boldScrollCheckbox');
    
    chrome.storage.sync.get(['boldScrollEnabled'], function(result) {
        checkbox.checked = result.boldScrollEnabled || false;
    });
    
    checkbox.addEventListener('change', function() {
        const isEnabled = checkbox.checked;
        
        chrome.storage.sync.set({ boldScrollEnabled: isEnabled }, function() {
            chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
                if (tabs[0]) {
                    chrome.tabs.sendMessage(tabs[0].id, {
                        action: 'toggleBoldScroll',
                        enabled: isEnabled
                    });
                }
            });
        });
    });
    
    chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
        if (request.action === 'updateCheckbox') {
            checkbox.checked = request.enabled;
        }
    });
});
