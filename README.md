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

## עריכת תוכן מהאתר (כפתור עריכה)

בפינה השמאלית-תחתונה יש כפתור עיפרון. אחרי הזנת סיסמה אפשר לערוך טקסטים ולשמור — השמירה יוצרת commit ב-GitHub ו-Vercel מפריס מחדש.

### הגדרת משתני סביבה ב-Vercel

בפרויקט ב-Vercel → **Settings** → **Environment Variables**, הוסיפו:

| שם | ערך לדוגמה |
|---|---|
| `ADMIN_PASSWORD` | `101101!` |
| `GITHUB_TOKEN` | Personal Access Token עם הרשאת **Contents: Read and write** |

אופציונלי (ברירת מחדל כבר מכוונת למאגר הזה):

- `GITHUB_OWNER` = `carmelilany-lgtm`
- `GITHUB_REPO` = `mada-stage3-lachish`
- `GITHUB_BRANCH` = `main`

### יצירת GitHub Token

1. [GitHub → Settings → Developer settings → Personal access tokens](https://github.com/settings/tokens)
2. צרו token (fine-grained מומלץ) עם גישה למאגר הזה והרשאת **Contents: Read and write**
3. הדביקו ב-Vercel כ-`GITHUB_TOKEN`
4. אחרי שמירת המשתנים — עשו **Redeploy** לפרויקט

ראה גם `.env.example` לבדיקה מקומית עם `vercel dev`.
