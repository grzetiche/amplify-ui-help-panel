import React from 'react';

/**
 * Component to render help content sections
 * @param {Object} content - Help content object with title, content, and sections
 */
export function HelpContent({ content }) {
  if (!content) {
    return (
      <div className="help-content-empty">
        <p>No help content available for this context.</p>
      </div>
    );
  }

  return (
    <div className="help-content">
      {content.title && (
        <h3 className="help-content-title">{content.title}</h3>
      )}
      
      {content.content && (
        <div 
          className="help-content-description"
          dangerouslySetInnerHTML={{ __html: content.content }}
        />
      )}

      {content.sections && content.sections.length > 0 && (
        <div className="help-content-sections">
          {content.sections.map((section, index) => (
            <div key={index} className="help-content-section">
              {section.heading && (
                <h4 className="help-section-heading">{section.heading}</h4>
              )}
              {section.content && (
                <div 
                  className="help-section-content"
                  dangerouslySetInnerHTML={{ __html: section.content }}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {content.links && content.links.length > 0 && (
        <div className="help-content-links">
          <h4>Learn more</h4>
          <ul>
            {content.links.map((link, index) => (
              <li key={index}>
                <a 
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="help-content-link"
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
