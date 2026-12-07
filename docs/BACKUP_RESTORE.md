# מדריך גיבוי ושחזור

## למה חשוב לגבות?

ללא גיבוי, בעיה אחת יכולה למחוק את כל הפורום:
- תקלה בשרת
- מחיקה בטעות
- פריצה
- שגיאה בקוד

**כלל הזהב: גבה כל יום – שחזר ברגע שצריך.**

---

## מה צריך לגבות?

| רכיב | מה כלול | עדיפות |
|------|---------|--------|
| **מסד נתונים** | משתמשים, דיונים, הגדרות | 🔴 קריטי |
| **קבצים ותמונות** | uploads, אווטרים | 🟠 גבוהה |
| **הגדרות** | config.json (ללא סיסמאות) | 🟡 בינונית |

---

## גיבוי מסד נתונים – MongoDB Atlas

### גיבוי אוטומטי (Atlas)

MongoDB Atlas שומר גיבויים אוטומטיים **כל 24 שעות** (ב-M0 Free).

**כיצד לשחזר מ-Atlas:**
1. פתח את ה-Cluster ב-Atlas
2. לחץ על **"..."** → **"Point-in-Time Restore"**
3. בחר תאריך לשחזור

### גיבוי ידני – mongodump

```bash
# גיבוי
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/nodebb" \
  --out="backup_$(date +%Y%m%d_%H%M%S)"

# דחיסה
tar -czf backup_$(date +%Y%m%d).tar.gz backup_*/
```

### שחזור – mongorestore

```bash
# חלץ
tar -xzf backup_20241215.tar.gz

# שחזר
mongorestore --uri="mongodb+srv://user:pass@cluster.mongodb.net/nodebb" \
  backup_20241215/nodebb/
```

---

## גיבוי קבצים

```bash
# גיבוי תיקיית uploads
tar -czf uploads_$(date +%Y%m%d).tar.gz nodebb/public/uploads/

# שחזור
tar -xzf uploads_20241215.tar.gz -C ./
```

---

## סקריפט גיבוי אוטומטי

```bash
# הרץ לגיבוי מלא:
bash scripts/backup.sh

# לגיבוי אוטומטי יומי – הוסף ל-crontab:
crontab -e
# הוסף שורה:
0 3 * * * cd /path/to/haforum && bash scripts/backup.sh >> logs/backup.log 2>&1
```

---

## גיבוי ל-Google Drive

```bash
# התקן rclone
curl https://rclone.org/install.sh | sudo bash

# הגדר:
rclone config
# בחר: Google Drive → תן שם: "gdrive"

# גבה:
rclone copy ./backups gdrive:haforum-backups/

# בדוק:
rclone ls gdrive:haforum-backups/
```

---

## תוכנית גיבוי מומלצת

| סוג גיבוי | תדירות | שמירה | מקום |
|-----------|--------|-------|------|
| DB יומי | כל יום ב-03:00 | 7 ימים | Atlas + Drive |
| DB שבועי | כל ראשון | 4 שבועות | Drive |
| DB חודשי | ראשון לחודש | 6 חודשים | Drive |
| Uploads | כל שבוע | 4 שבועות | Drive |

---

## בדיקת שלמות הגיבוי

```bash
# בדוק שקובץ הגיבוי לא פגום
tar -tzf backup_20241215.tar.gz | head -20

# בדוק גודל
ls -lh backups/

# שחזור לסביבת בדיקה (לא production!)
mongorestore --uri="TEST_URI" backup_20241215/
```

---

## תרחישי שחזור

### תרחיש 1: "מחקתי דיון בטעות"

NodeBB שומר דיונים מחוקים לפני המחיקה הסופית:
1. Admin → Topics → Deleted Topics
2. מצא את הדיון
3. לחץ **"Restore"**

### תרחיש 2: "המסד נתונים התקלקל"

```bash
# 1. עצור את NodeBB
./nodebb stop

# 2. שחזר מגיבוי
mongorestore --uri="$MONGODB_URI" --drop latest_backup/

# 3. הפעל מחדש
./nodebb start
```

### תרחיש 3: "הפורום לא נגיש"

```bash
# 1. בדוק לוגים
./nodebb log

# 2. בדוק חיבור DB
node -e "const mongoose = require('mongoose'); mongoose.connect(process.env.MONGODB_URI).then(() => console.log('DB OK')).catch(console.error)"

# 3. הפעל מחדש
./nodebb restart
```

### תרחיש 4: "עדכון שבר את הפורום"

```bash
# 1. חזור לגרסה קודמת
cd nodebb
git log --oneline -10
git checkout PREVIOUS_COMMIT_HASH

# 2. התקן תלויות
npm install --omit=dev

# 3. הפעל
./nodebb start
```
