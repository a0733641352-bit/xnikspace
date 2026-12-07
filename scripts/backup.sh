#!/bin/bash
# ============================================================
# סקריפט גיבוי – פורום קהילתי
# ============================================================
set -e

BACKUP_DIR="./backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="${BACKUP_DIR}/backup_${DATE}"

GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

log()   { echo -e "${GREEN}[✓]${NC} $1"; }
error() { echo -e "${RED}[✗]${NC} $1"; exit 1; }

echo ""
echo "============================================"
echo "   גיבוי פורום – ${DATE}"
echo "============================================"

mkdir -p "$BACKUP_DIR"

# --- גיבוי MongoDB ---
if [ -n "$MONGODB_URI" ]; then
  log "מגבה מסד נתונים MongoDB..."
  mongodump --uri="$MONGODB_URI" --out="${BACKUP_FILE}_db" 2>/dev/null && \
    log "מסד נתונים גובה ✓" || \
    echo "  mongodump לא זמין – גבה ידנית מ-MongoDB Atlas"
else
  log "MONGODB_URI לא מוגדר – דלג על גיבוי DB"
fi

# --- גיבוי קבצים ---
log "מגבה קבצים ותמונות..."
if [ -d "nodebb/public/uploads" ]; then
  tar -czf "${BACKUP_FILE}_uploads.tar.gz" nodebb/public/uploads/
  log "קבצים גובו ✓"
else
  log "אין תיקיית uploads עדיין"
fi

# --- גיבוי הגדרות ---
log "מגבה הגדרות..."
if [ -f "nodebb/config.json" ]; then
  # גיבוי ללא סיסמאות!
  python3 -c "
import json
with open('nodebb/config.json') as f:
    cfg = json.load(f)
# הסר סיסמאות רגישות
if 'mongo' in cfg and 'uri' in cfg['mongo']:
    cfg['mongo']['uri'] = 'REDACTED'
cfg['secret'] = 'REDACTED'
with open('${BACKUP_FILE}_config_safe.json', 'w') as f:
    json.dump(cfg, f, indent=2, ensure_ascii=False)
print('הגדרות גובו (ללא סיסמאות)')
  " 2>/dev/null || cp nodebb/config.json "${BACKUP_FILE}_config.json"
fi

log "גיבוי הושלם: ${BACKUP_FILE}"
echo ""
echo "קבצי גיבוי:"
ls -lh "${BACKUP_DIR}/"*"${DATE}"* 2>/dev/null
echo ""
echo "============================================"
echo "   חשוב: שמור את הגיבוי במקום בטוח!"
echo "============================================"
