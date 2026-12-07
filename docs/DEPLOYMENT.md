# מדריך פריסה ל-Render.com – חינמי

## מה זה Render?

Render הוא שירות אחסון ענן שמאפשר לאחסן אפליקציות Node.js **חינם לחלוטין**.

**יתרונות:**
- ✅ חינמי לגמרי
- ✅ לא צריך כרטיס אשראי
- ✅ HTTPS אוטומטי
- ✅ Deploy אוטומטי מ-GitHub
- ✅ לוגים בזמן אמת

**חסרונות:**
- ⚠️ האפליקציה "נרדמת" אחרי 15 דקות חוסר פעילות
- ⚠️ טעינה ראשונה לאחר שינה לוקחת 30–60 שניות
- ⚠️ 750 שעות/חודש (מספיק לאתר אחד)

---

## שלב 1 – העלאה ל-GitHub

### יצירת מאגר ב-GitHub

1. פתח https://github.com/new
2. שם המאגר: `haforum`
3. בחר **Private** (מומלץ – לא לחשוף את ה-config)
4. לחץ **Create repository**

### העלאת הקוד

```bash
cd haforum

# אתחל git (אם לא כבר)
git init
git add .
git commit -m "פרויקט פורום ראשוני"

# חבר ל-GitHub
git remote add origin https://github.com/YOUR-USERNAME/haforum.git
git branch -M main
git push -u origin main
```

> **חשוב:** וודא ש-`config.json` ו-`.env` ב-`.gitignore`!

---

## שלב 2 – יצירת שירות ב-Render

### 2.1 יצירת חשבון Render

1. פתח https://render.com
2. לחץ **"Get Started for Free"**
3. התחבר עם חשבון GitHub שלך
4. אמת את הדוא"ל

### 2.2 יצירת Web Service

1. בלוח הבקרה לחץ **"New +"**
2. בחר **"Web Service"**
3. בחר **"Connect a repository"**
4. בחר את המאגר `haforum`
5. לחץ **Connect**

### 2.3 הגדרות השירות

מלא את הפרטים הבאים:

| שדה | ערך |
|-----|-----|
| **Name** | `haforum` |
| **Region** | Frankfurt (EU) |
| **Branch** | `main` |
| **Root Directory** | `nodebb` |
| **Runtime** | Node |
| **Build Command** | `npm install --omit=dev` |
| **Start Command** | `node app` |
| **Plan** | Free |

### 2.4 משתני סביבה (Environment Variables)

לחץ על **"Advanced"** ואז **"Add Environment Variable"** עבור כל אחד:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | הכנס את ה-Connection String מ-Atlas |
| `SECRET` | צור מחרוזת אקראית: `openssl rand -hex 32` |
| `FORUM_URL` | `https://haforum.onrender.com` |
| `PORT` | `10000` |

> **אל תשים סיסמאות ב-GitHub!** רק ב-Environment Variables של Render.

### 2.5 הוספת דיסק קבוע (לתמונות ולקבצים)

1. לחץ **"Add Disk"**
2. Name: `uploads`
3. Mount Path: `/opt/render/project/src/public/uploads`
4. Size: 1 GB (חינמי)

### 2.6 פריסה

לחץ **"Create Web Service"**

Render יתחיל לבנות ולפרוס את הפורום. תהליך זה לוקח **5–10 דקות** בפעם הראשונה.

---

## שלב 3 – הגדרה ראשונית בענן

כאשר הפריסה הצליחה:

1. פתח את כתובת הפורום: `https://haforum.onrender.com`
2. אם רואה מסך Setup – NodeBB צריך לרוץ פעם ראשונה

**דרך ה-Shell של Render:**
1. ב-Render לחץ על **"Shell"**
2. הרץ:
```bash
node app --setup
```
מלא את הפרטים כמו בהתקנה המקומית, אבל עם ה-URL של Render.

---

## שלב 4 – חיבור דומיין (אופציונלי)

### דומיין חינמי מ-Render
הפורום מגיע עם כתובת: `https://haforum.onrender.com` – בחינם וב-HTTPS.

### דומיין משלך (.co.il)
1. קנה דומיין אצל ספק כמו GoDaddy, NameCheap, או אחד ישראלי
2. ב-Render: **Settings → Custom Domains → Add Custom Domain**
3. הזן את הדומיין שלך
4. Render יציג לך רשומות DNS להוסיף
5. אצל ספק הדומיין שלך, הוסף את רשומות ה-DNS
6. המתן עד 24 שעות להפצת ה-DNS

---

## שלב 5 – מניעת שינה (אופציונלי)

הפתרון הפשוט: שירות Ping חינמי

1. פתח https://cron-job.org (חינמי)
2. צור משימה חדשה:
   - URL: `https://haforum.onrender.com/api/config`
   - תדירות: כל 14 דקות
3. זה ישמור על הפורום ער 24/7

---

## בדיקות לאחר פריסה

| בדיקה | כיצד לבדוק |
|-------|-----------|
| הפורום עובד | פתח את הכתובת |
| HTTPS פועל | ראה מנעול בדפדפן |
| עברית מוצגת | בדוק כותרות וכפתורים |
| RTL תקין | בדוק יישור הטקסט |
| הרשמה עובדת | נסה להירשם |
| יצירת דיון | נסה לפתוח דיון |

---

## עדכון הפורום

כל Push ל-GitHub יגרום ל-Render לבנות ולפרוס מחדש אוטומטית:

```bash
git add .
git commit -m "תיאור השינוי"
git push origin main
```

---

**הצלחת! המשך למדריך [ADMIN_GUIDE.md](ADMIN_GUIDE.md) לניהול הפורום.**
