async function refreshStats() {
  const data = await chrome.storage.local.get([
    'discoveredHotels',
    'exportedHotels'
  ]);

  const found = (data.discoveredHotels || []).length;
  const exported = Object.keys(data.exportedHotels || {}).length;

  document.getElementById('stats').textContent =
    `Found: ${found} | Exported: ${exported} | New: ${Math.max(0, found-exported)}`;
}

function downloadUrls(urls) {
  const blob = new Blob([urls.join('\n')], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);

  chrome.downloads.download({
    url,
    filename: 'urls.txt',
    saveAs: true
  });
}

document.getElementById('exportNew').addEventListener('click', async () => {
  const data = await chrome.storage.local.get([
    'discoveredHotels',
    'exportedHotels'
  ]);

  const exported = data.exportedHotels || {};
  const urls = (data.discoveredHotels || []).filter(u => !exported[u]);

  downloadUrls(urls);

  const now = Date.now();
  urls.forEach(u => exported[u] = { exportedAt: now });

  await chrome.storage.local.set({ exportedHotels: exported });
  refreshStats();
});

document.getElementById('reexport').addEventListener('click', async () => {
  const data = await chrome.storage.local.get(['discoveredHotels']);
  downloadUrls(data.discoveredHotels || []);
});

document.getElementById('rescan').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  if (!tab?.url?.includes('booking.com')) {
    alert('Open a Booking.com page first.');
    return;
  }

  chrome.tabs.reload(tab.id);
  setTimeout(refreshStats, 500);
});

refreshStats();
