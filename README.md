<<<<<<< HEAD
# yotor-frontend
=======
# yotor-frontend

ዮቶር ቤተ ጉባዔ ድረ ገጽ — React (Vite) · React Router

## ማስኬድ
```bash
npm install
cp .env.example .env      # ለ local ባዶ VITE_API_URL ይበቃል
npm run dev               # http://localhost:5173  (backend በ :5000 መሮጥ አለበት)
npm run build             # → dist/
```
## ይዘት ማዘመን
ሁሉም ጽሑፍ `src/content.js` ውስጥ ነው (ኢሜይልና ስልክ `CONTACT` ውስጥ — የምሳሌ እሴቶች ናቸው)።

## ወደ GitHub
```bash
git init
git add .
git commit -m "Initial commit: Yotor frontend"
git branch -M main
git remote add origin https://github.com/<username>/yotor-frontend.git
git push -u origin main
```
## Deploy (Vercel ወይም Netlify)
- Framework: Vite · Build: `npm run build` · Output: `dist`
- Environment: `VITE_API_URL=https://<backend-url>` (ለምሳሌ Render የሰጠዎ አድራሻ)
- SPA routing: `vercel.json` እና `public/_redirects` ተካትተዋል።
- ከዚያ በ backend `CLIENT_ORIGIN` ውስጥ የ frontend አድራሻውን ያስገቡ።
>>>>>>> 55470db (installation of the project)
