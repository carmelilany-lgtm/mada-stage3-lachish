# מדריך השתלמות שלב ג׳ (מד״א)

אתר סטטי (HTML) למשתלמי פראמדיקים – שלב ג׳.

## כתובות

| עמוד | כתובת |
|---|---|
| מדריך כללי | https://mada-stage3.vercel.app/ |
| משתלמי לכיש | https://mada-stage3.vercel.app/lachish |

מהאתר הכללי: כפתור **משתלמי לכיש? לחצו כאן** בתפריט.

## פריסה ל-Vercel דרך GitHub

1. דחפו את הקוד ל-GitHub.
2. ב-[vercel.com](https://vercel.com) → ייבוא המאגר.
3. הגדרות ברירת מחדל מספיקות (אין build; `index.html` בשורש, `lachish/index.html` ל־`/lachish`).
4. **Deploy**.

## עדכון האתר

כל `git push` ל-`main` מפריס מחדש אוטומטית (אם חיברתם Git ב-Vercel).

## עריכת תוכן מהאתר (כפתור עריכה)

בפינה השמאלית-תחתונה יש כפתור עיפרון. אחרי הזנת סיסמה אפשר לערוך טקסטים ולשמור.

### משתני סביבה ב-Vercel

| שם | ערך לדוגמה |
|---|---|
| `ADMIN_PASSWORD` | `101101!` |
| `GITHUB_TOKEN` | Personal Access Token עם הרשאת **Contents: Read and write** |

אופציונלי:

- `GITHUB_OWNER` = `carmelilany-lgtm`
- `GITHUB_REPO` = `mada-stage3-lachish`
- `GITHUB_BRANCH` = `main`

ראה גם `.env.example`.
