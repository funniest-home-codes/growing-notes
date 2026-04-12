#!/bin/bash
# ============================================================
# Growing Notes — Auto-Sync Script
# ============================================================
# 목적: 블로그 저장소의 변경사항을 주기적으로 GitHub에 자동 푸시
# 실행: launchd (com.yomi.growing-notes.sync.plist) — 10분 간격
# 로그: .auto-sync.log (저장소 루트)
#
# 동작:
#   1. 작업 폴더로 이동
#   2. 변경 사항 확인
#   3. 없으면 조용히 종료
#   4. 있으면 add → commit → push
#   5. 모든 결과를 로그에 기록
#
# 설계 원칙:
#   - set -euo pipefail: 오류 시 즉시 중단, 로그에 남김
#   - 조용한 종료: 변경 없을 때는 로그만 남기고 정상 종료
#   - 푸시 실패는 경고 (네트워크 일시 장애 허용)
# ============================================================

set -euo pipefail

REPO_DIR="$HOME/Developer/my-blog"
LOG_FILE="$REPO_DIR/.auto-sync.log"

# 로그 타임스탬프 헬퍼
log() {
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*" >> "$LOG_FILE"
}

cd "$REPO_DIR"

# 변경사항 존재 여부 확인
# - git diff: 워킹 디렉토리 vs 인덱스
# - git diff --cached: 인덱스 vs HEAD
# - git status --porcelain: untracked 파일 포함 모든 변경
if git diff --quiet && git diff --cached --quiet && [[ -z "$(git status --porcelain)" ]]; then
  log "✓ no changes to sync"
  exit 0
fi

# 변경사항 스테이징
git add -A

# 커밋 메시지: 변경 파일 수 + 타임스탬프
CHANGED_COUNT=$(git diff --cached --name-only | wc -l | tr -d ' ')
COMMIT_MSG="auto-sync: ${CHANGED_COUNT} file(s) at $(date '+%Y-%m-%d %H:%M:%S')"

# 커밋 생성 (실패 시 에러 로그 + 종료)
if ! git commit -m "$COMMIT_MSG" >> "$LOG_FILE" 2>&1; then
  log "✗ commit failed"
  exit 1
fi

log "◎ committed: ${COMMIT_MSG}"

# GitHub에 푸시 (네트워크 실패 허용)
if git push origin main >> "$LOG_FILE" 2>&1; then
  log "✓ pushed to origin/main"
else
  log "⚠ push failed (will retry next cycle)"
  exit 1
fi
