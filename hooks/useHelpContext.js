import { useMemo } from 'react';

/**
 * Hook to determine the appropriate help context based on current view and action
 * @param {string} view - Current view (e.g., 'bucket-list', 'object-list')
 * @param {string} action - Current action (e.g., 'upload', 'create', 'delete')
 * @returns {string} Help context key
 */
export function useHelpContext(view = 'bucket-list', action) {
  return useMemo(() => {
    // Action takes priority over view for context determination
    if (action) {
      switch (action) {
        case 'upload':
          return 'object-upload';
        case 'create':
          return 'bucket-create';
        case 'delete':
          return 'object-delete';
        default:
          return action;
      }
    }

    // Default to view-based context
    return view || 'bucket-list';
  }, [view, action]);
}
