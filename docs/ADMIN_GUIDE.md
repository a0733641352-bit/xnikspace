# מדריך ניהול – הפורום שלנו

## כניסה לממשק הניהול

**כתובת:** `https://YOUR-FORUM.com/admin`

כנס עם שם המשתמש והסיסמה שהגדרת בהתקנה.

---

## ניהול קטגוריות

### יצירת קטגוריה חדשה

1. בממשק ניהול: **Categories**
2. לחץ **"+ New Category"**
3. מלא:
   - **Name:** שם הקטגוריה בעברית
   - **Description:** תיאור קצר
   - **Icon:** בחר אייקון (FontAwesome)
   - **Color:** צבע הקטגוריה
   - **Parent Category:** להשאיר ריק לקטגוריה ראשית, או לבחור קטגוריה אב
4. לחץ **Save**

### עריכת קטגוריה קיימת

1. לחץ על שם הקטגוריה
2. ערוך את השדות
3. לחץ **Save**

### מחיקת קטגוריה

1. פתח את הקטגוריה לעריכה
2. גלול למטה ולחץ **"Delete Category"**
3. אשר את המחיקה

> ⚠️ מחיקת קטגוריה עם דיונים – הדיונים יועברו ל-"אוסף" ולא יימחקו.

### שינוי סדר קטגוריות

גרור ושחרר (Drag & Drop) ברשימת הקטגוריות.

---

## ניהול משתמשים

### חיפוש משתמש

1. **Users → Search Users**
2. הקלד שם משתמש או דוא"ל
3. לחץ **Search**

### עריכת פרטי משתמש

1. לחץ על שם המשתמש
2. ערוך: שם, דוא"ל, קבוצה, הגדרות
3. לחץ **Save Changes**

### חסימת משתמש

1. פתח פרופיל המשתמש (בממשק ניהול)
2. לחץ **"Ban User"**
3. בחר:
   - **Ban temporarily:** חסימה זמנית (ציין כמה ימים)
   - **Ban permanently:** חסימה קבועה
4. הוסף סיבה (תוצג למשתמש)
5. לחץ **Confirm**

### ביטול חסימה

1. **Users → Banned Users**
2. מצא את המשתמש
3. לחץ **"Unban"**

### שינוי קבוצה / הרשאות

1. פתח פרופיל המשתמש
2. לחץ **"Manage User Groups"**
3. הוסף/הסר מקבוצות:
   - `Global Moderators` = מנחה כללי
   - `Administrators` = מנהל

---

## ניהול קבוצות ורמות

### קבוצות מוגדרות מראש

| קבוצה | סמכויות |
|-------|----------|
| אורחים | קריאה בלבד (ניתן לשינוי) |
| משתמשים רשומים | קריאה, כתיבה |
| Global Moderators | ניהול דיונים, חסימה |
| Administrators | ניהול מלא |

### יצירת קבוצה מותאמת אישית

1. **Groups → Create New Group**
2. תן שם: `משתמשים ותיקים`
3. הגדר הרשאות
4. הוסף חברים

---

## ניהול דיונים

### הצמדת דיון

בתוך הדיון (כמנהל): לחץ על ⋮ ← **"Pin Topic"**

### נעילת דיון

לחץ על ⋮ ← **"Lock Topic"**

### העברת דיון לקטגוריה אחרת

לחץ על ⋮ ← **"Move Topic"** ← בחר קטגוריה

### מחיקת דיון

לחץ על ⋮ ← **"Delete Topic"** ← אשר

### מחיקת הודעה בתוך דיון

לחץ על ⋮ ← **"Delete Post"**

---

## טיפול בדיווחים

1. **Admin → Flags** (דגלים)
2. רשימת ההודעות שדווחו
3. לחץ על דיווח כדי לראות את ההקשר
4. פעל בהתאם:
   - **Dismiss:** התעלם מהדיווח
   - **Delete Post:** מחק את ההודעה
   - **Ban User:** חסום את המשתמש

---

## הגדרות כלליות

### שם הפורום ותיאור

**Admin → Settings → General**:
- **Forum Title:** שם הפורום
- **Forum Description:** תיאור קצר
- **Logo:** העלה לוגו

### הרשמה

**Admin → Settings → User**:
- **Registration Type:**
  - `No Registration` = ללא הרשמה
  - `Email Confirmation Required` = אימות דוא"ל
  - `Admin Approval Required` = אישור מנהל
  - `Invite Only` = הזמנות בלבד

### דוא"ל

**Admin → Settings → Email**:
- **From Address:** כתובת השולח
- **SMTP Host:** שרת דוא"ל

**הגדרה חינמית עם Gmail:**
- SMTP Host: `smtp.gmail.com`
- Port: `587`
- Username: כתובת Gmail שלך
- Password: **App Password** (לא הסיסמה הרגילה!)

> צור App Password ב: Google Account → Security → 2-Step Verification → App Passwords

---

## ניהול תוספים (Plugins)

### תוספים מומלצים (חינמיים)

| תוסף | תפקיד | התקנה |
|------|--------|--------|
| `nodebb-plugin-spam-be-gone` | מניעת ספאם | npm install |
| `nodebb-plugin-sso-google` | כניסה עם Google | npm install |
| `nodebb-plugin-markdown` | עיצוב Markdown | npm install |
| `nodebb-plugin-emoji` | אמוג'ים | npm install |

### התקנת תוסף

```bash
cd nodebb
npm install nodebb-plugin-PLUGIN-NAME
./nodebb restart
```

ואז ב-Admin → Plugins → חפש ← Activate.

---

## ניהול מיתוג (Branding)

### שינוי שם ולוגו

**Admin → Settings → General**:
- **Forum Title:** שם הפורום
- **Logo:** העלה תמונה (מומלץ: PNG שקוף, 200x60px)
- **Favicon:** אייקון קטן (32x32px)

### שינוי צבעים

**Admin → Appearance → Themes → HaForum Theme → Customize**:
- שנה משתני CSS לפי הצורך

### הוספת CSS מותאם אישית

**Admin → Appearance → Custom CSS/HTML**:
```css
/* כאן תוכל להוסיף CSS מותאם */
:root {
  --primary: #2563eb;  /* שנה צבע ראשי */
}
```

---

## ניהול קבצים ואחסון

### הגדרות העלאה

**Admin → Settings → Post**:
- **Max File Size:** גודל מקסימלי לקובץ (MB)
- **Allowed File Types:** סוגי קבצים מותרים
- **Image Quality:** איכות תמונות

### ניקוי תמונות ישנות

```bash
cd nodebb
./nodebb upgrade --clean-uploads
```

---

## גיבוי ושחזור

ראה מדריך מלא ב-[BACKUP_RESTORE.md](BACKUP_RESTORE.md)

---

## מדדים וסטטיסטיקות

**Admin → Dashboard:**
- מספר משתמשים רשומים
- פוסטים היום
- משתמשים פעילים
- נתוני תעבורה

**Admin → Analytics:**
- גרפים של פעילות לאורך זמן
- נושאים פופולריים
- משתמשים פעילים
