# מדריך אחסון חינמי מלא

## השוואת אפשרויות אחסון חינמיות

| שירות | סוג | RAM | אחסון | כרטיס? | שינה? | מתאים ל-NodeBB? |
|-------|-----|-----|-------|--------|-------|----------------|
| **Render (Free)** | Web App | 512MB | 1GB Disk | ❌ | ✅ אחרי 15 דק׳ | ✅ **מומלץ** |
| Railway (Starter) | Web App | 512MB | 1GB | ❌ | ❌ | ✅ טוב |
| Fly.io (Free) | Container | 256MB | 3GB | ✅ | ❌ | ⚠️ מורכב |
| Vercel | Serverless | - | - | ❌ | - | ❌ לא מתאים |
| Netlify | Static | - | - | ❌ | - | ❌ לא מתאים |
| Heroku (Free) | הופסק | - | - | - | - | ❌ בתשלום |

---

## מסד נתונים – השוואה

| שירות | סוג | נפח | כרטיס? | SSL? | מתאים ל-NodeBB? |
|-------|-----|-----|--------|------|----------------|
| **MongoDB Atlas M0** | MongoDB | 512MB | ❌ | ✅ | ✅ **מומלץ** |
| Redis Cloud (Free) | Redis | 30MB | ❌ | ✅ | ✅ (מגביל) |
| Neon (Free) | PostgreSQL | 512MB | ❌ | ✅ | ⚠️ ניסיוני |
| PlanetScale (Free) | MySQL | 5GB | ❌ | ✅ | ❌ לא נתמך |

> **מדוע MongoDB Atlas?** NodeBB פותח מקורית עם MongoDB. יציב, מהיר, ולא דורש כרטיס אשראי.

---

## Stack מומלץ: Render + MongoDB Atlas

### עלויות

| רכיב | עלות |
|------|------|
| Render Web Service (Free) | 0₪ |
| MongoDB Atlas M0 | 0₪ |
| Render Disk 1GB | 0₪ |
| דומיין onrender.com | 0₪ |
| **סה"כ** | **0₪/חודש** |

### מגבלות

| מגבלה | ערך |
|-------|-----|
| RAM | 512MB |
| עיבוד | 0.1 CPU |
| תעבורה | ללא הגבלה |
| בנייה | 500 דקות/חודש |
| שינה | אחרי 15 דק׳ חוסר פעילות |
| MongoDB | 512MB נתונים |
| קבצים | 1GB (Disk) |

### כמה משתמשים יכול לתמוך?

- **גולשים בו-זמנית:** 20–50
- **משתמשים רשומים:** עד ~5,000 (עם 512MB MongoDB)
- **דיונים:** עד ~50,000
- **עמוד לחודש:** ללא הגבלה

> לצמיחה גדולה – שדרג ל-Render Starter ($7/חודש) + MongoDB M2 ($9/חודש) = $16/חודש.

---

## מניעת שינה (Uptime Trick)

הפתרון: Ping חינמי כל 14 דקות

### אפשרות א׳ – cron-job.org (ממולץ)

1. פתח https://cron-job.org
2. צור חשבון חינמי
3. לחץ **"Create Cronjob"**
4. **URL:** `https://YOUR-FORUM.onrender.com/api/config`
5. **Execution schedule:** כל 14 דקות
6. לחץ **Create**

### אפשרות ב׳ – UptimeRobot

1. פתח https://uptimerobot.com
2. צור חשבון חינמי
3. **Add New Monitor**:
   - Type: HTTP(s)
   - URL: `https://YOUR-FORUM.onrender.com/api/config`
   - Monitoring Interval: 5 דקות
4. לחץ **Create Monitor**

**בונוס:** UptimeRobot גם שולח התראות אם הפורום נפל!

---

## חיבור דומיין ישראלי

### ספקי דומיין עברי מומלצים

| ספק | מחיר .co.il | הערות |
|-----|------------|-------|
| NameCheap | ~$10/שנה | ממשק נוח |
| GoDaddy | ~50₪/שנה | ישראלי |
| 101domain | ~$8/שנה | |

### שלבים לחיבור

1. **ב-Render:** Settings → Custom Domains → Add Custom Domain
2. **הזן:** `haforum.co.il`
3. **Render יציג:**
   ```
   CNAME: haforum.co.il → haforum.onrender.com
   ```
4. **אצל ספק הדומיין:** הוסף רשומת CNAME:
   - Type: CNAME
   - Name: `@` או `www`
   - Value: `haforum.onrender.com`
5. המתן 1–24 שעות

---

## גיבוי ל-Google Drive (חינמי)

```bash
# התקן rclone
curl https://rclone.org/install.sh | sudo bash

# הגדר Google Drive
rclone config

# גיבוי יומי
rclone copy ./backups gdrive:haforum-backups
```

---

## שדרוג בעתיד (כשהפורום גדל)

| שלב | מתי? | עלות |
|-----|------|------|
| Render Starter | 50+ משתמשים בו-זמנית | $7/חודש |
| MongoDB M2 | 512MB מלא | $9/חודש |
| Render Standard | 100+ משתמשים | $25/חודש |
| VPS (DigitalOcean) | 500+ משתמשים | $24/חודש |
