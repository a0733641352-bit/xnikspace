#!/bin/bash
# ============================================================
# סקריפט שחזור – פורום קהילתי
# ============================================================
set -e

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

log()   { echo -e "${GREEN}[✓]${NC} $1"; }
error() { echo -e "${RED}[✗]${NC} $1"; exit 1; }
warn()  { echo -e "${YELLOW}[!]${NC} $1"; }

echo ""
echo "============================================"
echo "   שחזור פורום מגיבוי"
echo "============================================"

BACKUP_DIR="./backups"

# הצגת גיבויים זמינים
echo ""
echo "גיבויים זמינים:"
ls "${BACKUP_DIR}" 2>/dev/null | grep -E "^backup_" | sed 's/_db$//' | sed 's/_uploads\.tar\.gz$//' | sort -u | nl

echo ""
read -p "הזן שם הגיבוי לשחזור (ללא סיומת): " BACKUP_NAME

BACKUP_PATH="${BACKUP_DIR}/${BACKUP_NAME}"

# שחזור DB
if [ -d "${BACKUP_PATH}_db" ]; then
  warn "שחזור יחליף את מסד הנתונים הנוכחי!"
  read -p "האם להמשיך? (yes/no): " CONFIRM
  [ "$CONFIRM" != "yes" ] && error "שחזור בוטל"

  log "משחזר מסד נתונים..."
  mongorestore --uri="$MONGODB_URI" "${BACKUP_PATH}_db/" && log "DB שוחזר ✓"
fi

# שחזור קבצים
if [ -f "${BACKUP_PATH}_uploads.tar.gz" ]; then
  log "משחזר קבצים..."
  tar -xzf "${BACKUP_PATH}_uploads.tar.gz" -C ./
  log "קבצים שוחזרו ✓"
fi

log "שחזור הושלם ✓"
echo "הפעל מחדש את NodeBB כדי להחיל את השינויים"
