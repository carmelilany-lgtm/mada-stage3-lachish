# מדריך השתלמות שלב ג׳ – מרחב לכיש (מד״א)

אתר סטטי (HTML) למשתלמי פראמדיקים – שלב ג׳, מרחב לכיש.

## פריסה ל-Vercel דרך GitHub

1. צרו מאגר חדש ב-GitHub (למשל `mada-stage3-lachish`).
2. דחפו את הקוד:
   ```bash
   cd /Users/carmelilany/Projects/mada-stage3-lachish
   git add .
   git commit -m "Add stage 3 interactive guide"
   git remote add origin https://github.com/YOUR_USERNAME/mada-stage3-lachish.git
   git push -u origin main
   ```
3. ב-[vercel.com](https://vercel.com) → **Add New Project** → ייבוא המאגר מ-GitHub.
4. הגדרות ברירת מחדל מספיקות (אין build; הקובץ `index.html` בשורש).
5. **Deploy** – תקבלו כתובת כמו `https://mada-stage3-lachish.vercel.app`.

## עדכון האתר

כל `git push` ל-`main` מפריס מחדש אוטומטית (אם חיברתם Git ב-Vercel).
