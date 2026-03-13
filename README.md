# Scroll Bolder Chrome Extension

A lightweight Chrome extension that transforms your browser's scrollbar into a bold, 50px wide navigation element with a single toggle.

## Features

- **Bold Scrollbar**: Expands scrollbar width to 50px for better visibility
- **One-Click Toggle**: Simple checkbox interface to enable/disable the feature
- **Real-Time Changes**: Instantly applies modifications without page reload
- **State Persistence**: Remembers your preference across browser sessions
- **Professional Design**: Home green color scheme with smooth gradients
- **Cross-Platform Compatibility**: Works on all websites with scrollable content

## Installation

### Developer Mode Installation

1. **Download the Extension**: Download or clone this repository to your local machine.
2. **Open Chrome Extensions**: Open Google Chrome and navigate to `chrome://extensions/`
3. **Enable Developer Mode**: Toggle the "Developer mode" switch in the top-right corner
4. **Load Extension**: Click the "Load unpacked" button and select the extension folder
5. **Verify Installation**: The "Scroll Bolder" extension should appear in your extensions list

## Usage

### Basic Operation

1. **Click Extension Icon**: Click the Scroll Bolder icon in your Chrome toolbar
2. **Toggle Checkbox**: Check the "Enable Bold Scrollbar" checkbox to activate the feature
3. **Instant Effect**: The current tab's scrollbar will immediately expand to 50px
4. **Disable**: Uncheck the checkbox to restore the original scrollbar

### Visual Features

- **Gradient Design**: Beautiful green gradient scrollbar with hover effects
- **Smooth Transitions**: Animated interactions for better user experience
- **Consistent Styling**: Maintains the home green color scheme throughout

## Technical Specifications

### Architecture

- **Manifest V3**: Built with the latest Chrome extension standards
- **Modular Design**: Clean separation of concerns across components
- **Efficient Communication**: Optimized message passing between scripts
- **Storage Integration**: Uses Chrome's sync storage for state persistence

### File Structure

```
scroll-bolder/
├── manifest.json          # Extension configuration
├── popup.html            # Main popup interface
├── popup.css             # Popup styling with green theme
├── popup.js              # Popup logic and state management
├── content.js            # Content script for DOM manipulation
├── background.js         # Service worker for extension lifecycle
├── styles.css            # Bold scrollbar styles
└── README.md             # This documentation file
```

### Browser Compatibility

- **Chrome**: Full support with Manifest V3
- **Edge**: Compatible (Chromium-based)
- **Firefox**: Limited support (requires Manifest V2 adaptation)
- **Safari**: Not supported (different extension architecture)

## Security & Performance

- **Minimal Permissions**: Only requires activeTab and storage permissions
- **No External Dependencies**: Pure JavaScript implementation
- **Efficient DOM Manipulation**: Optimized CSS injection and removal
- **Memory Management**: Proper cleanup of style elements

## Troubleshooting

### Common Issues

**Extension doesn't load:**
- Verify Developer Mode is enabled
- Check for manifest.json syntax errors
- Ensure all files are in the same directory

**Scrollbar doesn't change:**
- Refresh the page after enabling
- Check browser console for errors
- Verify the website has scrollable content

**Settings don't persist:**
- Check Chrome sync settings
- Ensure storage permissions are granted
- Try disabling and re-enabling the extension

### Debug Mode

1. Open Chrome DevTools (F12)
2. Go to the "Console" tab
3. Look for any JavaScript errors
4. Check the "Extensions" page for error messages

## Development

### Building from Source

1. Clone or download the repository
2. Open in your preferred code editor
3. Load as unpacked extension in Chrome
4. Make changes and reload the extension

### Customization

**Color Scheme:**
- Modify CSS variables in `popup.css` and `content.js`
- Update gradient colors for different themes

**Scrollbar Width:**
- Change `--scrollbar-width` variable in `content.js`
- Adjust border-radius values accordingly

## License

This project is open source and available under the MIT License.

## Support

For issues, feature requests, or contributions:
- Report bugs through GitHub issues
- Submit pull requests for improvements
- Contact the development team for support

---

**Version**: 1.0.0  
**Last Updated**: 2025  
**Compatibility**: Chrome Manifest V3
