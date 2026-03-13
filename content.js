let boldScrollEnabled = false;
let originalStyles = null;
let styleElement = null;

chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === 'toggleBoldScroll') {
        boldScrollEnabled = request.enabled;
        if (boldScrollEnabled) {
            enableBoldScroll();
        } else {
            disableBoldScroll();
        }
    }
});

function enableBoldScroll() {
    if (styleElement) return;
    
    styleElement = document.createElement('style');
    styleElement.textContent = `
        :root {
            --scrollbar-width: 100px;
        }
        
        html {
            scrollbar-width: var(--scrollbar-width);
        }
        
        ::-webkit-scrollbar {
            width: var(--scrollbar-width) !important;
            height: var(--scrollbar-width) !important;
        }
        
        ::-webkit-scrollbar-track {
            background: #2d5016 !important;
            border-radius: 25px !important;
        }
        
        ::-webkit-scrollbar-thumb {
            background: linear-gradient(180deg, #4a7c28 0%, #6b9e3f 50%, #8bc34a 100%) !important;
            border-radius: 25px !important;
            border: 2px solid #2d5016 !important;
        }
        
        ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(180deg, #5a8c38 0%, #7bae4f 50%, #9bd35a 100%) !important;
        }
        
        ::-webkit-scrollbar-thumb:active {
            background: linear-gradient(180deg, #4a7c28 0%, #6b9e3f 50%, #8bc34a 100%) !important;
        }
        
        ::-webkit-scrollbar-corner {
            background: #2d5016 !important;
        }
        
        * {
            scrollbar-width: var(--scrollbar-width);
            scrollbar-color: #6b9e3f #2d5016;
        }
    `;
    
    document.head.appendChild(styleElement);
}

function disableBoldScroll() {
    if (styleElement) {
        styleElement.remove();
        styleElement = null;
    }
}

chrome.storage.sync.get(['boldScrollEnabled'], function(result) {
    boldScrollEnabled = result.boldScrollEnabled || false;
    if (boldScrollEnabled) {
        enableBoldScroll();
    }
});
