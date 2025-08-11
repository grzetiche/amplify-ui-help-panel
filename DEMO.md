# Demo Instructions

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/amplify-ui-help-panel.git
   cd amplify-ui-help-panel
   ```

2. **Start the demo server**
   ```bash
   npm run demo
   ```

3. **Open the demo**
   - Go to http://localhost:8080/demo-improved.html
   - Or run `npm run demo:open` (if you have `open` command)

## What You'll See

The demo includes:

- **S3 Storage Browser**: Interactive table showing buckets and objects
- **Contextual Help Panel**: Updates automatically when you navigate
- **Close/Show Help**: Click × to close help panel, "Show Help" to reopen
- **Real User Flow**: Click buckets to see objects, help content switches
- **Clean Layout**: Side-by-side content and help panel

## Demo Features

### Context Testing
- **Bucket List View**: Shows bucket-related help content
- **Object List View**: Shows object-related help content  
- **Automatic Switching**: Help updates when you click between views
- **Interactive Demo**: Real S3 browser behavior with contextual help

### UI Testing  
- **Responsive Design**: Clean table layout with hover effects
- **Contextual Updates**: Help content changes based on user actions
- **Toggle Help**: Close help panel with × button, reopen with "Show Help"
- **Navigation**: Click buckets to navigate, use "Back" button
- **Professional Styling**: Amazon-style design with proper spacing

## Browser Requirements

- **Modern browsers**: Chrome 60+, Firefox 60+, Safari 12+, Edge 79+
- **JavaScript enabled**: Uses React via CDN
- **No build step required**: Pure HTML/CSS/JS demo

## Troubleshooting

### Port Already in Use
```bash
# Try a different port
python3 -m http.server 8081
# Then visit http://localhost:8081/demo.html
```

### Python Not Available
```bash
# Use Node.js instead
npx http-server -p 8080
# Then visit http://localhost:8080/demo.html
```

### Demo Not Loading
- Check browser console for errors
- Ensure you're accessing the correct URL
- Try refreshing the page

## Demo Architecture

The demo uses:
- **React 18** via CDN (no build step)
- **Babel Standalone** for JSX transformation
- **Pure CSS** for styling
- **Static HTML** for easy deployment

This approach makes it easy for anyone to run the demo without complex setup.
