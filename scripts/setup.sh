#!/bin/bash
# ============================================================
# סקריפט התקנה מלאה – פורום קהילתי NodeBB בעברית
# ============================================================
set -e

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log()   { echo -e "${GREEN}[✓]${NC} $1"; }
warn()  { echo -e "${YELLOW}[!]${NC} $1"; }
error() { echo -e "${RED}[✗]${NC} $1"; exit 1; }

echo ""
echo "============================================"
echo "   הפורום שלנו – התקנת NodeBB בעברית"
echo "============================================"
echo ""

# --- בדיקות מקדימות ---
log "בודק גרסת Node.js..."
node_version=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
[ "$node_version" -lt 18 ] && error "נדרש Node.js 18 ומעלה. גרסה נוכחית: $(node -v)"
log "Node.js $(node -v) ✓"

log "בודק npm..."
npm --version > /dev/null 2>&1 || error "npm לא מותקן"
log "npm $(npm --version) ✓"

log "בודק git..."
git --version > /dev/null 2>&1 || error "git לא מותקן"
log "git ✓"

# --- קבלת הגדרות ---
echo ""
echo "--- הגדרות פרויקט ---"
read -p "שם הפורום [הפורום שלנו]: " FORUM_NAME
FORUM_NAME=${FORUM_NAME:-"הפורום שלנו"}

read -p "כתובת URL של הפורום [http://localhost:4567]: " FORUM_URL
FORUM_URL=${FORUM_URL:-"http://localhost:4567"}

read -p "MongoDB Connection String: " MONGO_URI
[ -z "$MONGO_URI" ] && error "חייב להזין MongoDB URI"

read -p "כתובת דוא\"ל מנהל: " ADMIN_EMAIL
[ -z "$ADMIN_EMAIL" ] && error "חייב להזין דוא\"ל מנהל"

read -s -p "סיסמת מנהל (לא תוצג): " ADMIN_PASS
echo ""
[ ${#ADMIN_PASS} -lt 8 ] && error "הסיסמה חייבת להיות לפחות 8 תווים"

# --- שכפול NodeBB ---
echo ""
log "מוריד NodeBB מ-GitHub..."
if [ -d "nodebb" ]; then
  warn "תיקיית nodebb קיימת – מדלג על ההורדה"
else
  git clone https://github.com/NodeBB/NodeBB.git nodebb
fi

cd nodebb

log "מתקין תלויות NodeBB..."
npm install --omit=dev

# --- יצירת config.json ---
log "יוצר קובץ הגדרות..."
cat > config.json << EOF
{
  "url": "${FORUM_URL}",
  "secret": "$(openssl rand -hex 32)",
  "database": "mongo",
  "mongo": {
    "host": "",
    "port": 27017,
    "username": "",
    "password": "",
    "database": "nodebb",
    "uri": "${MONGO_URI}"
  },
  "port": 4567
}
EOF

log "הגדרות נשמרו ✓"

# --- התקנת ערכת שפה עברית ---
log "מתקין תרגום עברי..."
mkdir -p public/language/he

# --- התקנת ערכת עיצוב מותאמת ---
log "מתקין ערכת עיצוב HaForum..."
cd ..
if [ -d "nodebb/node_modules/nodebb-theme-haforum" ]; then
  warn "ערכת עיצוב כבר מותקנת"
else
  cp -r theme nodebb/node_modules/nodebb-theme-haforum
fi
cd nodebb

# --- הפעלה ראשונה ---
log "מפעיל NodeBB לראשונה (setup mode)..."
echo ""
warn "בשלב הבא תתבקש להזין פרטי מנהל"
echo ""

node app --setup << SETUP_EOF
${FORUM_URL}
${FORUM_NAME}
he
4567
mongo
${MONGO_URI}
${ADMIN_EMAIL}
${ADMIN_PASS}
${ADMIN_PASS}
SETUP_EOF

log "NodeBB הותקן בהצלחה ✓"
echo ""
echo "============================================"
echo "   ההתקנה הושלמה!"
echo "   הרץ: cd nodebb && node app"
echo "   כתובת: ${FORUM_URL}"
echo "============================================"
