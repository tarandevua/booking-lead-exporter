# 🏨 Booking.com Hotel Lead Scraper Extension

A Chrome Extension that extracts hotel listings from Booking.com search pages, sends them to a backend enrichment pipeline, and tracks parsed hotels directly inside the page.

It works with your existing Node.js scraper (Booking → Google Places → Website → Email/Instagram → CSV).

---

# 🚀 Features

## 📌 Core Features

- Extracts all hotels from Booking.com search results
- Sends hotel URLs to your backend parser
- Tracks which hotels are already parsed
- Shows live statistics (Found / Parsed / Remaining)
- Supports pagination & infinite scroll
- Re-scan button for new listings

## 🧠 Smart Parsing Integration

Works with your backend pipeline:

- Booking.com scraping
- Google Places enrichment
- Website scraping (email, Instagram, etc.)
- CSV export

## ✅ Visual Indicators

- ✔ Parsed hotels
- ⏳ Pending hotels
- ❌ Failed hotels

Displayed directly inside Booking.com UI

---

# 🧱 Architecture

```text
Booking.com Page
      ↓
Content Script (Chrome Extension)
      ↓
Extract Hotel URLs
      ↓
Send to Backend API
      ↓
Node.js Parser Pipeline
      ↓
Google Places API
      ↓
Website Scraper
      ↓
Return enriched data
      ↓
Update UI badges in Booking.com
```

---

# 📦 Installation (Development Mode)

## 1. Clone project

```bash
git clone https://github.com/your-repo/booking-scraper-extension
cd booking-scraper-extension
```

---

## 2. Load extension in Chrome

1. Open Chrome
2. Go to:

   ```
   chrome://extensions/
   ```

3. Enable **Developer Mode**
4. Click **Load unpacked**
5. Select the `extension/` folder

---

# ⚙️ Configuration

Edit `config.js` (or hardcoded endpoint in background script):

```js
export const API_ENDPOINT = "http://localhost:3000/api/hotels/parse";
```

Optional:

```js
export const MAX_BATCH_SIZE = 20;
export const AUTO_PARSE_ON_LOAD = false;
```

---

# 🧩 How It Works

## 1. Detect hotels

The extension scans Booking search results:

```js
a[data-testid="title-link"]
```

Extracts:

- Hotel name
- Booking URL

---

## 2. Normalize URLs

Removes:

- tracking params
- language variants
- pagination noise

Example:

```
https://www.booking.com/hotel/tr/cp-antalya.en-gb.html?aid=...
↓
https://www.booking.com/hotel/tr/cp-antalya.en-gb.html
```

---

## 3. Send to backend

```json
POST /api/hotels/parse
{
  "urls": [
    "https://booking.com/hotel/..."
  ]
}
```

---

## 4. Backend enrichment pipeline

Your existing system:

```text
Booking URL
  ↓
Playwright Scraper
  ↓
Google Places API
  ↓
Website Scraper
  ↓
Email + Instagram extraction
  ↓
CSV / Database storage
```

---

## 5. UI updates

Extension injects:

- Sidebar panel
- Per-hotel status badge
- Live counters

---

# 📊 UI Features

## Sidebar

```
┌──────────────────────────┐
│ 🏨 Booking Lead Scraper  │
├──────────────────────────┤
│ Found: 42               │
│ Parsed: 30              │
│ Remaining: 12           │
│                         │
│ [Parse New Hotels]      │
│ [Reparse Failed]        │
│ [Export CSV]            │
└──────────────────────────┘
```

---

## Hotel badges

Inside each hotel card:

```
✓ Parsed
⏳ Pending
❌ Failed
```

---

# 🔁 Pagination Support

The extension automatically:

- detects new results
- re-scans DOM changes
- updates stats dynamically

Powered by `MutationObserver`

---

# 💾 Storage

Uses:

```js
chrome.storage.local;
```

Stores:

```json
{
  "parsedHotels": {
    "bookingUrl": {
      "status": "success",
      "timestamp": 1234567890
    }
  }
}
```

---

# 🔐 Permissions

Required in `manifest.json`:

```json
{
  "permissions": ["storage", "activeTab", "scripting"],
  "host_permissions": ["https://www.booking.com/*"]
}
```

---

# 🛠 Tech Stack

- Chrome Extension Manifest V3
- JavaScript (Vanilla)
- MutationObserver API
- Chrome Storage API
- Fetch API (backend communication)

---

# 🔥 Use Cases

- Hotel lead generation
- Travel agency automation
- CRM enrichment
- Sales outreach databases
- Market research

---

# 🚀 Roadmap

- [ ] CSV export from extension
- [ ] Supabase sync
- [ ] Duplicate detection across pages
- [ ] Multi-tab batch processing
- [ ] AI-based hotel scoring
- [ ] Email verification integration

---

# ⚠️ Notes

- Booking.com DOM may change → selectors may need updates
- Use responsibly and respect website terms
- Backend should handle rate limiting & retries

---

# 📄 License

MIT
