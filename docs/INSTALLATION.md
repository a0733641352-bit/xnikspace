# מדריך התקנה מלא – פורום קהילתי NodeBB

## שלב א׳ – הכנת הסביבה

### 1. התקן Node.js

**Windows:**
1. פתח https://nodejs.org
2. הורד גרסה LTS (הירוקה)
3. הרץ את קובץ ה-installer
4. לחץ Next בכל השלבים
5. לאחר ההתקנה, פתח **Command Prompt** והקלד:
   ```
   node --version
   ```
   אמור להופיע: `v20.x.x` (או גרסה חדשה יותר)

**Mac:**
```bash
# אם אין Homebrew, התקן קודם:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# התקן Node.js:
brew install node
```

**Linux (Ubuntu/Debian):**
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 2. בדוק שהכל מותקן

```bash
node --version    # צריך להיות v18 ומעלה
npm --version     # צריך להיות 8 ומעלה
git --version     # צריך להיות 2 ומעלה
```

---

## שלב ב׳ – הורדת הפרויקט

```bash
# שכפל את הפרויקט
git clone https://github.com/YOUR-USERNAME/haforum.git
cd haforum

# שכפל את NodeBB
git clone https://github.com/NodeBB/NodeBB.git nodebb
cd nodebb

# התקן תלויות
npm install --omit=dev
```

> **זמן משוער:** 3–8 דקות תלוי במהירות האינטרנט

---

## שלב ג׳ – הגדרת מסד נתונים (MongoDB Atlas – חינם)

### 1. יצירת חשבון MongoDB Atlas

1. פתח https://www.mongodb.com/atlas
2. לחץ **"Try Free"**
3. מלא שם, דוא״ל, סיסמה
4. בחר **"M0 – Free Tier"** (חינמי לעד 512MB)

### 2. יצירת Cluster

1. בחר **ספק ענן**: AWS / Google Cloud / Azure
2. בחר **אזור**: Frankfurt (EU West) – הקרוב לישראל
3. תן שם: `haforum-db`
4. לחץ **"Create Cluster"**

> יצירת ה-Cluster לוקחת 1–3 דקות

### 3. הגדרת גישה

**יצירת משתמש:**
1. בתפריט השמאלי: **Security → Database Access**
2. לחץ **"Add New Database User"**
3. בחר **Password authentication**
4. שם משתמש: `haforum-admin`
5. סיסמה: **צור סיסמה חזקה ורשום אותה!**
6. Database User Privileges: **Atlas Admin**
7. לחץ **Add User**

**פתיחת גישה מאינטרנט:**
1. בתפריט השמאלי: **Security → Network Access**
2. לחץ **"Add IP Address"**
3. לחץ **"Allow Access From Anywhere"** (0.0.0.0/0)
4. לחץ **Confirm**

> בסביבת production מומלץ להגביל ל-IP של Render

### 4. קבלת Connection String

1. לחץ על **"Connect"** ליד ה-Cluster
2. בחר **"Connect your application"**
3. בחר **Driver: Node.js** ו-**Version: 4.1 or later**
4. העתק את ה-Connection String:
   ```
   mongodb+srv://haforum-admin:<password>@haforum-db.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. **החלף `<password>` בסיסמה שיצרת**

---

## שלב ד׳ – הגדרת NodeBB

### 1. הרץ setup

```bash
cd nodebb
./nodebb setup
```

**ענה על השאלות:**

```
URL of this installation: http://localhost:4567
Please enter a NodeBB secret: [לחץ Enter – יוצר אוטומטית]
Which database to use: mongo
MongoDB connection URI: [הדבק את ה-Connection String מהשלב הקודם]
Administrator username: admin
Administrator email: your@email.com
Administrator password: [בחר סיסמה חזקה]
```

### 2. בדוק שההתקנה הצליחה

```bash
./nodebb start
```

פתח דפדפן בכתובת: **http://localhost:4567**

אם רואים את דף הבית של NodeBB – ההתקנה הצליחה! ✓

---

## שלב ה׳ – התקנת ערכת העיצוב

```bash
# חזור לתיקיית הפרויקט
cd ..

# העתק את ערכת העיצוב
cp -r theme nodebb/node_modules/nodebb-theme-haforum

# הפעל מחדש
cd nodebb && ./nodebb restart
```

**הפעלת ערכת העיצוב:**
1. פתח http://localhost:4567/admin
2. בתפריט: **Appearance → Themes**
3. מצא **HaForum Theme** ולחץ **Activate**
4. לחץ **Rebuild & Restart**

---

## שלב ו׳ – הגדרת שפה עברית

1. פתח http://localhost:4567/admin
2. **Settings → General**
3. **Default Language**: בחר **עברית (he)**
4. **Localization → Date/Time Format**: DD/MM/YYYY
5. לחץ **Save**

**התקנת תרגום:**
```bash
cp -r theme/language/he nodebb/public/language/
cd nodebb && ./nodebb build
```

---

## שלב ז׳ – יצירת קטגוריות

```bash
node ../scripts/create-categories.js
```

---

## בדיקות לאחר ההתקנה

פתח כל קישור ובדוק שהוא עובד:

| בדיקה | כתובת | תקין? |
|-------|-------|-------|
| דף הבית | http://localhost:4567 | |
| הרשמה | http://localhost:4567/register | |
| התחברות | http://localhost:4567/login | |
| ממשק ניהול | http://localhost:4567/admin | |
| קטגוריות | http://localhost:4567/categories | |
| חיפוש | http://localhost:4567/search | |

---

## שגיאות נפוצות

### "Cannot connect to MongoDB"
- בדוק שה-Connection String נכון
- בדוק שהוספת 0.0.0.0/0 ב-Network Access
- בדוק שהסיסמה במקום `<password>` נכונה

### "Port 4567 already in use"
```bash
lsof -i :4567 | awk 'NR>1 {print $2}' | xargs kill -9
```

### הממשק מוצג ב-LTR (שמאלית)
- בדוק שהפעלת את ערכת העיצוב HaForum
- הרץ `./nodebb build` ורענן

---

**הצלחת! המשך למדריך [DEPLOYMENT.md](DEPLOYMENT.md) כדי לפרוס לאינטרנט.**
