# מדריך פתרון תקלות

## בדיקה מהירה – רשימת ביקורת

כאשר יש תקלה, בדוק בסדר הזה:

```bash
# 1. בדוק שהתהליך רץ
./nodebb status

# 2. בדוק לוגים
./nodebb log

# 3. בדוק חיבור DB
node -e "require('./src/database').init().then(() => console.log('DB OK')).catch(console.error)"

# 4. בנה מחדש
./nodebb build

# 5. הפעל מחדש
./nodebb restart
```

---

## תקלות נפוצות

### ❌ "Cannot connect to database"

**סימפטומים:** הפורום לא עולה, שגיאת חיבור בלוגים.

**פתרון:**
```bash
# 1. בדוק שה-URI נכון
echo $MONGODB_URI

# 2. בדוק חיבור
node -e "
const { MongoClient } = require('mongodb');
MongoClient.connect(process.env.MONGODB_URI)
  .then(() => console.log('✓ חיבור תקין'))
  .catch(e => console.error('✗ שגיאה:', e.message));
"

# 3. בדוק ב-Atlas שה-IP מורשה (0.0.0.0/0)
# 4. בדוק שהסיסמה ב-URI נכונה (ללא תווים מיוחדים לא מקודדים)
```

---

### ❌ "Port already in use"

```bash
# מצא מה משתמש בפורט
lsof -i :4567

# סגור אותו
kill -9 PID_NUMBER

# או בפקודה אחת:
kill -9 $(lsof -ti:4567)
```

---

### ❌ "EACCES: permission denied"

```bash
# תקן הרשאות
sudo chown -R $USER:$USER .
chmod -R 755 .
```

---

### ❌ הממשק מוצג ב-LTR (לא RTL)

**בדוק:**
1. ערכת העיצוב HaForum מופעלת? (Admin → Appearance → Themes)
2. הרץ `./nodebb build` ורענן דף
3. ב-DevTools (F12) בדוק שיש `dir="rtl"` ב-`<html>`

```bash
# בנה מחדש את כל הנכסים
cd nodebb && ./nodebb build
```

---

### ❌ "Internal Server Error" (500)

```bash
# בדוק לוגים מפורטים
NODE_ENV=development node app 2>&1 | tail -50
```

---

### ❌ תמונות לא נטענות

**ב-Render:** בדוק שה-Disk מחובר ל-`/opt/render/project/src/public/uploads`.

```bash
# בדוק שתיקיית uploads קיימת ובעלת הרשאות
ls -la public/uploads/
chmod 755 public/uploads/
```

---

### ❌ אימות דוא"ל לא עובד

```bash
# בדוק הגדרות SMTP
# Admin → Settings → Email → Test Email Configuration
```

**עם Gmail – בדוק:**
1. הפעלת 2-Step Verification
2. יצרת App Password (לא סיסמה רגילה)
3. הגדרת ב-SMTP: port 587, TLS enabled

---

### ❌ חיפוש לא עובד

NodeBB Free Edition משתמש בחיפוש פנימי.

```bash
# בנה אינדקס חיפוש מחדש
cd nodebb
node app --reindex
```

---

### ❌ הפורום איטי

```bash
# בדוק שימוש ב-RAM
free -m

# בדוק לוגים
./nodebb log | grep -E "Error|WARN|slow"

# אפשר Cache
# Admin → Settings → Advanced → Cache
```

---

### ❌ "build failed" ב-Render

**סיבות נפוצות:**
1. package.json שגוי – בדוק שהסינטקס תקין
2. חסרה תלות – בדוק node_modules
3. Node.js גרסה – ודא שהגדרת `engines` ב-package.json

```json
{
  "engines": { "node": ">=18.x" }
}
```

---

### ❌ 502 Bad Gateway

הפורום לא רץ. ב-Render בדוק:
1. **Logs** – מה הכשל?
2. **Events** – האם הפריסה הסתיימה?
3. **Environment Variables** – כולם מוגדרים?

---

## כיצד לקרוא לוגים

```bash
# 10 שגיאות אחרונות
./nodebb log | grep -E "ERROR|error" | tail -10

# לוגים של שעה אחרונה
./nodebb log | grep "$(date '+%Y-%m-%d %H')"

# לוג בזמן אמת
./nodebb log -f
```

---

## איפוס מלא (אחרון!)

> ⚠️ פעולה זו מוחקת **הכל**. עשה גיבוי קודם!

```bash
# 1. עצור
./nodebb stop

# 2. נקה DB (ב-Atlas: drop database nodebb)
# 3. מחק config.json
rm config.json

# 4. הרץ setup מחדש
./nodebb setup
```

---

## קישורים שימושיים

| משאב | קישור |
|------|-------|
| תיעוד NodeBB | https://docs.nodebb.org |
| קהילת NodeBB | https://community.nodebb.org |
| GitHub NodeBB | https://github.com/NodeBB/NodeBB/issues |
| MongoDB Atlas Status | https://www.mongodb.com/cloud/atlas/status |
| Render Status | https://status.render.com |
