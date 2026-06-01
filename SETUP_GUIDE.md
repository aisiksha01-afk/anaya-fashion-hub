# Anaya Fashion Hub — Complete Setup & Deployment Guide

---

## 📁 Project Structure

```
anaya-fashion-hub/
├── public/
│   ├── logo.png              ← Your logo file (copy here)
│   └── images/               ← All product images (KBLZ1.png, LDSFN6.jpeg, etc.)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── Skeleton.jsx
│   │   └── WhatsAppFloat.jsx
│   ├── data/
│   │   └── products.js       ← Product fetcher + local fallback data
│   ├── hooks/
│   │   └── useProducts.js    ← React hook for product data
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── CollectionPage.jsx
│   │   ├── ProductDetailPage.jsx
│   │   ├── AboutPage.jsx
│   │   └── ContactPage.jsx
│   ├── utils/
│   │   └── constants.js      ← Business info, WhatsApp config
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── .env.example
```

---

## 🖼️ Step 1: Add Your Images

Copy all product images and logo into the correct folders:

```
public/
  logo.png          ← logo_png.png (rename to logo.png)
  images/
    KBLZ1.png
    KBLZ2.png
    KBLZ3.png
    KBLZ4.png
    ... (all KBLZ images)
    LDSFN1.png
    LDSFN2.png
    LDSFN3.png
    LDSFN4.png
    LDSFN5.png
    LDSFN6.jpeg     ← Note: .jpeg extension
    ... (all LDSFN images)
```

> ⚠️ Image filenames must exactly match the `Image` column in your Google Sheet (case-sensitive).

---

## 💻 Step 2: Local Development

### Prerequisites
- Node.js 18+ (download from nodejs.org)
- Git

### Install & Run

```bash
# 1. Navigate to project folder
cd anaya-fashion-hub

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

---

## 📊 Step 3: Google Sheets Integration

This lets you add/update products without touching code.

### Setup Google Sheets

1. Open your Google Sheet (Anaya_Fashion_Hub_Products)
2. Go to **File → Share → Publish to web**
3. Under "Link", select:
   - First dropdown: **Sheet1**
   - Second dropdown: **Comma-separated values (.csv)**
4. Click **Publish** → confirm
5. Copy the URL (it looks like: `https://docs.google.com/spreadsheets/d/ABCD.../pub?gid=0&single=true&output=csv`)

### Add URL to Project

Create a `.env` file in the project root:

```env
VITE_PRODUCTS_CSV_URL=https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/pub?gid=0&single=true&output=csv
```

### Add to Vercel (for production)

1. Go to your Vercel project → **Settings → Environment Variables**
2. Add: `VITE_PRODUCTS_CSV_URL` = your CSV URL
3. Redeploy

> 💡 Without this URL, the site uses the built-in local data. Adding the URL enables live updates from Google Sheets.

---

## 🐙 Step 4: GitHub Setup

```bash
# 1. Create new repo on github.com
# Name it: anaya-fashion-hub
# Keep it Public or Private

# 2. Initialize git in project folder
cd anaya-fashion-hub
git init
git add .
git commit -m "Initial commit - Anaya Fashion Hub website"

# 3. Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/anaya-fashion-hub.git
git branch -M main
git push -u origin main
```

---

## 🚀 Step 5: Vercel Deployment

### Option A: Via Vercel Dashboard (Easiest)

1. Go to [vercel.com](https://vercel.com) → Sign up / Log in
2. Click **"Add New Project"**
3. Import your GitHub repo: `anaya-fashion-hub`
4. Settings (Vercel auto-detects Vite):
   - Framework: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add Environment Variable:
   - `VITE_PRODUCTS_CSV_URL` = your Google Sheets CSV URL
6. Click **Deploy**
7. Your site is live at `https://anaya-fashion-hub.vercel.app`

### Option B: Via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Custom Domain (Optional)

1. In Vercel: **Settings → Domains**
2. Add your domain (e.g., `anayafashionhub.com`)
3. Follow DNS instructions from Vercel

---

## ➕ Step 6: Adding New Products

### Method 1: Google Sheets (Recommended)

Just add a new row to your Google Sheet with these columns filled:

| Column | Value | Notes |
|--------|-------|-------|
| Product ID | `KBLZ26` | Unique ID, no spaces |
| Category | `Kids` | Must match exactly |
| Sub Category | `Kids Blazer` | Must match exactly |
| Product Name | `Blazer` | Display name |
| Price | `599` | Numbers only |
| Sizes | `5 to 15` | Range OR `M, L, XL` |
| Description | `Best for all Events` | Short description |
| Status | `Active` | Must be `Active` to show |
| Featured | `Yes` / `No` | Shows in Featured section |
| New Arrivals | `Yes` / `No` | Shows in New Arrivals |
| Image | `KBLZ26.png` | Must match filename exactly |
| Stock Status | `In` | `In` = in stock |
| Display | `Yes` | Must be `Yes` to show |

Then upload the product image to `public/images/KBLZ26.png`.

> 🔄 The website auto-fetches new data — no code changes needed!

### Method 2: Update Local CSV Fallback

Edit `src/data/products.js` and add a new row to the `LOCAL_PRODUCTS_CSV` string.

---

## 🆕 Adding New Categories

Categories are **fully automatic** — no code changes needed!

If you add a product with `Category = "Gents"` and `Sub Category = "Shirts"`:
- A new **Gents Collection** link automatically appears in the Navbar
- A new `/collection/gents` page is created automatically
- The filter options update automatically

---

## 🛠️ Common Tasks

### Update Business Phone Number
Edit `src/utils/constants.js`:
```js
whatsapp: '+917801988097',  // ← change this
```

### Update WhatsApp Group Link
Edit `src/utils/constants.js`:
```js
whatsappGroup: 'https://chat.whatsapp.com/YOUR_NEW_LINK',
```

### Change Products Per Page
Edit `src/utils/constants.js`:
```js
export const PRODUCTS_PER_PAGE = 24;  // ← change this
```

### Build for Production
```bash
npm run build
# Output goes to: dist/
```

---

## 📱 Features Checklist

- ✅ Mobile-first responsive design
- ✅ Burgundy theme matching logo
- ✅ Dynamic categories from product data
- ✅ Product search
- ✅ Filter by sub-category
- ✅ Sort (Newest, Price Low–High, Price High–Low)
- ✅ Pagination (24 per page)
- ✅ WhatsApp ordering with pre-filled message
- ✅ WhatsApp Group join button
- ✅ Instagram follow button
- ✅ Wholesale section
- ✅ Floating WhatsApp button
- ✅ Product detail page with size/quantity selector
- ✅ Related products
- ✅ SEO meta tags
- ✅ Google Sheets live data sync
- ✅ Local fallback data (works without internet)
- ✅ Skeleton loading states
- ✅ Out-of-stock handling
- ✅ Image error fallback
- ✅ Vercel SPA routing (`vercel.json`)

---

## 🔧 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool (fast dev server) |
| Tailwind CSS | Styling |
| React Router v6 | Page routing |
| PapaParse | CSV parsing |
| Google Sheets | Product management |
| Vercel | Hosting & deployment |
| GitHub | Version control |

---

## 📞 Support

WhatsApp: +917801988097
Instagram: @anaya_fashion_hub_01
