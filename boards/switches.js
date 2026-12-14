/* Shared preview switches: 320 · Large text (large=1). Boards with their own large-text rules set data-native-large on <html> first. */
(() => {
  const root = document.documentElement
  const p = new URLSearchParams(location.search)
  if (p.get('large') === '1') {
    root.classList.add('large')
    if (!root.hasAttribute('data-native-large') && p.get('mode') !== 'walkins') root.classList.add('zoomed')
  }
})()
