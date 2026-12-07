#!/bin/bash
# ============================================================
# סקריפט פריסה ל-Render.com – חינמי
# ============================================================
set -e

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

log()  { echo -e "${GREEN}[✓]${NC} $1"; }
warn() { echo -e "${YELLOW}[!]${NC} $1"; }

echo ""
echo "============================================"
echo "   פריסה ל-Render.com"
echo "============================================"

# בדיקת משתני סביבה הכרחיים
[ -z "$MONGODB_URI" ] && { warn "MONGODB_URI לא מוגדר"; exit 1; }
[ -z "$FORUM_URL" ]   && export FORUM_URL="https://haforum.onrender.com"
[ -z "$SECRET" ]      && export SECRET=$(openssl rand -hex 32)

log "משתני סביבה מוכנים ✓"

# יצירת config.json מהסביבה
cat > nodebb/config.json << EOF
{
  "url": "${FORUM_URL}",
  "secret": "${SECRET}",
  "database": "mongo",
  "mongo": {
    "uri": "${MONGODB_URI}"
  },
  "port": ${PORT:-4567}
}
EOF

log "config.json נוצר ✓"

# התקנת תלויות
cd nodebb
npm install --omit=dev

log "תלויות הותקנו ✓"

# הפעלה
log "מפעיל NodeBB..."
node app
