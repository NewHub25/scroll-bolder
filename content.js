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
    styleElement.id = 'bold-scroll-style';
    styleElement.textContent = `
        :root {
            --sb-size: 10px;
        }

        * {
            scrollbar-width: auto !important; 
        }
        
        ::-webkit-scrollbar {
            width: var(--sb-size) !important;
            height: var(--sb-size) !important;
            display: block !important;
        }
        
        ::-webkit-scrollbar-track {
            background: #2d5016 !important;
            border-radius: 10px !important;
        }
        
        ::-webkit-scrollbar-thumb {
            background: linear-gradient(180deg, #4a7c28 0%, #6b9e3f 50%, #8bc34a 100%) !important;
            border-radius: 10px !important;
            border: 3px solid #2d5016 !important; 
        }
        
        ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(180deg, #5a8c38 0%, #7bae4f 50%, #9bd35a 100%) !important;
        }

        body::-webkit-scrollbar, 
        html::-webkit-scrollbar {
            width: var(--sb-size) !important;
        }
    `;
    
    document.documentElement.appendChild(styleElement);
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
