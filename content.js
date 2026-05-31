(function () {
  function findHotels() {
    const urls = new Set();
    document.querySelectorAll('a[href*="/hotel/"]').forEach(a => {
      const n = normalizeBookingUrl(a.href);
      if (n && n.includes('booking.com/hotel/')) urls.add(n);
    });
    return [...urls];
  }

  async function markHotels() {
    const data = await chrome.storage.local.get(['exportedHotels']);
    const exported = data.exportedHotels || {};

    document.querySelectorAll('a[data-testid="title-link"]').forEach(a => {
      const url = normalizeBookingUrl(a.href);
      if (!url) return;

      if (a.parentElement?.querySelector('.ble-badge')) return;

      const badge = document.createElement('span');
      badge.className = 'ble-badge';
      badge.textContent = exported[url] ? '✓ Exported' : 'New';
      badge.style.cssText =
        'margin-left:8px;padding:2px 6px;border-radius:4px;font-size:11px;background:' +
        (exported[url] ? '#16a34a;color:white' : '#f59e0b;color:black');

      a.insertAdjacentElement('afterend', badge);
    });

    chrome.storage.local.set({ discoveredHotels: findHotels() });
  }

  markHotels();

  const observer = new MutationObserver(() => markHotels());
  observer.observe(document.body, { childList: true, subtree: true });

  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === 'rescan') {
      markHotels();
      sendResponse({ ok: true });
    }
  });
})();
