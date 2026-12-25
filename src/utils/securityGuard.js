/**
 * Copyright & Anti-Tampering Protection for Ahmed Perfumes Studio
 * Prohibits unauthorized inspection, right-click image extraction, and automated scraping.
 */
export function initSecurityGuard() {
  if (typeof window === 'undefined') return () => {};

  const handleContextMenu = (e) => {
    const tag = e.target?.tagName;
    if (tag === 'IMG' || tag === 'CANVAS' || e.target?.closest?.('[data-protected="true"]')) {
      e.preventDefault();
    }
  };

  const handleDragStart = (e) => {
    if (e.target?.tagName === 'IMG' || e.target?.tagName === 'CANVAS') {
      e.preventDefault();
    }
  };

  const handleKeyDown = (e) => {
    const key = e.key?.toLowerCase();
    // Block Ctrl+S (Save), Ctrl+U (View Source), F12 & Ctrl+Shift+I/J/C in production
    if (
      (e.ctrlKey && (key === 's' || key === 'u')) ||
      (import.meta.env.PROD &&
        (e.key === 'F12' || (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(key))))
    ) {
      e.preventDefault();
    }
  };

  document.addEventListener('contextmenu', handleContextMenu);
  document.addEventListener('dragstart', handleDragStart);
  document.addEventListener('keydown', handleKeyDown);

  return () => {
    document.removeEventListener('contextmenu', handleContextMenu);
    document.removeEventListener('dragstart', handleDragStart);
    document.removeEventListener('keydown', handleKeyDown);
  };
}
