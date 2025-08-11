import React, { useState, useEffect } from 'react';
import { HelpContent } from './HelpContent';
import { useHelpContext } from '../../hooks/useHelpContext';

/**
 * Generic Help Panel component for Amplify applications
 * @param {Object} props
 * @param {Object} props.helpData - Help content data object
 * @param {string} props.currentView - Current view context
 * @param {string} props.currentAction - Current action context
 * @param {boolean} props.isOpen - Whether panel is open
 * @param {Function} props.onToggle - Toggle panel visibility
 * @param {string} props.position - Panel position ('right' | 'left')
 * @param {Object} props.customStyles - Custom CSS styles
 */
export function HelpPanel({
  helpData = {},
  currentView,
  currentAction,
  isOpen = false,
  onToggle,
  position = 'right',
  customStyles = {}
}) {
  const [panelOpen, setPanelOpen] = useState(isOpen);
  const helpContext = useHelpContext(currentView, currentAction);
  const currentContent = helpData[helpContext];

  // Sync with external isOpen prop
  useEffect(() => {
    setPanelOpen(isOpen);
  }, [isOpen]);

  const handleToggle = () => {
    const newState = !panelOpen;
    setPanelOpen(newState);
    if (onToggle) {
      onToggle(newState);
    }
  };

  const panelClasses = [
    'amplify-help-panel',
    `amplify-help-panel--${position}`,
    panelOpen ? 'amplify-help-panel--open' : 'amplify-help-panel--closed'
  ].join(' ');

  return (
    <>
      {/* Help Panel Toggle Button */}
      <button
        className="amplify-help-panel-toggle"
        onClick={handleToggle}
        aria-label={panelOpen ? 'Close help panel' : 'Open help panel'}
        aria-expanded={panelOpen}
        style={customStyles.toggleButton}
      >
        <span className="amplify-help-panel-toggle-icon">
          {panelOpen ? '✕' : '?'}
        </span>
        <span className="amplify-help-panel-toggle-text">
          {panelOpen ? 'Close help' : 'Help'}
        </span>
      </button>

      {/* Help Panel */}
      <div 
        className={panelClasses}
        style={{
          ...customStyles.panel,
          transform: panelOpen ? 'translateX(0)' : 
            position === 'right' ? 'translateX(100%)' : 'translateX(-100%)'
        }}
        role="complementary"
        aria-label="Help panel"
        aria-hidden={!panelOpen}
      >
        <div className="amplify-help-panel-header" style={customStyles.header}>
          <h2 className="amplify-help-panel-title">Help</h2>
          <button
            className="amplify-help-panel-close"
            onClick={handleToggle}
            aria-label="Close help panel"
            style={customStyles.closeButton}
          >
            ✕
          </button>
        </div>

        <div className="amplify-help-panel-content" style={customStyles.content}>
          <HelpContent content={currentContent} />
        </div>
      </div>

      {/* Overlay */}
      {panelOpen && (
        <div 
          className="amplify-help-panel-overlay"
          onClick={handleToggle}
          style={customStyles.overlay}
        />
      )}
    </>
  );
}
