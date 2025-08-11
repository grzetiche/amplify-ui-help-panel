# Amplify Help Panel

A generic, reusable help panel component for AWS Amplify applications.

## Features

- **Generic & Reusable**: Works with any Amplify app, not just S3 Storage Browser
- **Contextual Help**: Automatically shows relevant help based on current view/action
- **Customizable**: Supports custom styling and content
- **Accessible**: Built with ARIA attributes and keyboard navigation
- **Responsive**: Works on desktop and mobile devices
- **Zero Dependencies**: Uses only React built-ins

## Quick Demo

**Try it now:**
```bash
git clone https://github.com/your-username/amplify-ui-help-panel.git
cd amplify-ui-help-panel
python3 -m http.server 8080
```
Then visit http://localhost:8080/demo-improved.html

**Features demonstrated:**
- Click buckets to see contextual help switch to object help
- Real-time help content updates based on user actions
- Clean side-panel layout with interactive demo

## Installation

**Option 1: Copy the demo implementation**
```bash
# Copy demo-improved.html to your project
# Customize the helpContent object for your use case
```

**Option 2: Extract components** 
```bash
# Use the React components from the demo
# Adapt the CSS styling to match your design system
```

## Basic Usage

```jsx
import React, { useState } from 'react';

function S3StorageBrowserDemo() {
  const [currentView, setCurrentView] = useState('bucket-list');
  const [selectedBucket, setSelectedBucket] = useState(null);
  
  const helpContent = {
    'bucket-list': {
      title: 'S3 Buckets',
      content: 'Amazon S3 buckets are containers that hold your files...',
      sections: [
        {
          heading: 'Creating a bucket',
          content: 'Click the "Create bucket" button...'
        }
      ]
    },
    'object-list': {
      title: 'S3 Objects', 
      content: 'Objects are the files stored in your S3 buckets...'
    }
  };

  const currentHelpContent = helpContent[currentView];

  return (
    <div className="demo-container">
      <div className="demo-content">
        {/* Your S3 browser content */}
        {currentView === 'bucket-list' ? renderBuckets() : renderObjects()}
      </div>
      <div className="demo-help">
        <div className="help-panel">
          <h3>{currentHelpContent.title}</h3>
          <p>{currentHelpContent.content}</p>
          {/* Render sections */}
        </div>
      </div>
    </div>
  );
}
```

## Advanced Usage

### Custom Help Content

```jsx
const customHelpContent = {
  'my-custom-view': {
    title: 'My Custom Feature',
    content: 'This is help for my custom feature.',
    sections: [
      {
        heading: 'Getting Started',
        content: 'Follow these steps to get started...'
      }
    ],
    links: [
      {
        text: 'Learn more',
        url: 'https://docs.aws.amazon.com/...'
      }
    ]
  }
};

<HelpPanel
  helpData={customHelpContent}
  currentView="my-custom-view"
/>
```

### With Actions

```jsx
function StorageComponent() {
  const [currentAction, setCurrentAction] = useState();

  const handleUpload = () => {
    setCurrentAction('upload');
    // Upload logic
  };

  return (
    <>
      <button onClick={handleUpload}>Upload Files</button>
      
      <HelpPanel
        helpData={defaultHelpContent}
        currentView="object-list"
        currentAction={currentAction}
      />
    </>
  );
}
```

### Custom Styling

```jsx
const customStyles = {
  panel: { width: '500px' },
  header: { background: '#f0f0f0' },
  toggleButton: { background: '#007bb6' }
};

<HelpPanel
  helpData={defaultHelpContent}
  customStyles={customStyles}
  position="left"
/>
```

## API Reference

### HelpPanel Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `helpData` | `Object` | `{}` | Help content data object |
| `currentView` | `string` | `undefined` | Current view context |
| `currentAction` | `string` | `undefined` | Current action context |
| `isOpen` | `boolean` | `false` | Whether panel is open |
| `onToggle` | `Function` | `undefined` | Toggle callback |
| `position` | `'left' \| 'right'` | `'right'` | Panel position |
| `customStyles` | `Object` | `{}` | Custom CSS styles |

### useHelpContext Hook

```jsx
import { useHelpContext } from '@aws-amplify/ui-react-help-panel';

const contextKey = useHelpContext(view, action);
```

Returns the appropriate help context key based on current view and action.

### Help Content Structure

```javascript
{
  'context-key': {
    title: 'Help Title',
    content: 'Main help content (supports HTML)',
    sections: [
      {
        heading: 'Section Title',
        content: 'Section content (supports HTML)'
      }
    ],
    links: [
      {
        text: 'Link Text',
        url: 'https://example.com'
      }
    ]
  }
}
```

## Integration with Amplify UI Components

### Storage Browser

```jsx
import { StorageBrowser } from '@aws-amplify/ui-react-storage';
import { HelpPanel, defaultHelpContent } from '@aws-amplify/ui-react-help-panel';

function StorageApp() {
  const [currentView, setCurrentView] = useState('bucket-list');

  return (
    <>
      <StorageBrowser 
        onViewChange={setCurrentView}
      />
      <HelpPanel
        helpData={defaultHelpContent}
        currentView={currentView}
      />
    </>
  );
}
```

### Authenticator

```jsx
import { Authenticator } from '@aws-amplify/ui-react';
import { HelpPanel } from '@aws-amplify/ui-react-help-panel';

const authHelpContent = {
  'auth-signin': {
    title: 'Sign In Help',
    content: 'Enter your credentials to sign in...'
  }
};

<Authenticator>
  {({ signOut, user }) => (
    <>
      <main>Your app content</main>
      <HelpPanel
        helpData={authHelpContent}
        currentView="auth-signin"
      />
    </>
  )}
</Authenticator>
```

## Accessibility

The help panel includes:
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader compatibility

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## License

Apache 2.0
