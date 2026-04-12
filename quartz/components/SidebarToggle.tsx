import { QuartzComponent, QuartzComponentConstructor } from "./types"

const SidebarToggle: QuartzComponent = () => {
  return null
}

SidebarToggle.css = `
/* ========================================
   사이드바 토글 버튼 (Obsidian 스타일)
   ======================================== */
.sidebar-toggle-btn {
  position: fixed;
  top: 24px;
  left: 24px;
  width: 42px;
  height: 42px;
  border: 1px solid var(--lightgray);
  border-radius: 12px;
  background: var(--light);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  transition: opacity 0.2s ease, box-shadow 0.2s ease, transform 0.15s ease;
  opacity: 0.5;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  padding: 0;
}

.sidebar-toggle-btn:hover {
  opacity: 1;
  box-shadow: 0 4px 16px rgba(0,0,0,0.15);
  transform: scale(1.05);
}

.sidebar-toggle-btn:active {
  transform: scale(0.95);
}

.sidebar-toggle-btn svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: var(--darkgray);
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* 사이드바 열린 상태: 패널 하이라이트 */
body:not(.sidebar-collapsed) .sidebar-toggle-btn .sidebar-icon-panel {
  fill: var(--lightgray);
}

/* 사이드바 접힌 상태: 패널 비움 */
body.sidebar-collapsed .sidebar-toggle-btn .sidebar-icon-panel {
  fill: none;
}

body.sidebar-collapsed .sidebar-toggle-btn {
  opacity: 0.7;
}

/* ========================================
   사이드바 슬라이딩 (margin-left 드로어 방식)
   사이드바 너비는 유지한 채 margin-left로 밀어냄
   → 텍스트 리플로우 없이 깨끗한 슬라이드
   ======================================== */
.left.sidebar {
  transition: margin-left 0.4s cubic-bezier(0.25, 0.1, 0.25, 1),
              opacity 0.3s ease;
  overflow: hidden;
}

body.sidebar-collapsed .left.sidebar {
  margin-left: calc(-1 * var(--sidebar-width)) !important;
  opacity: 0;
  pointer-events: none;
}

/* 사이드바 접힘 시: 좌우 대칭 여백 */
body.sidebar-collapsed .page {
  max-width: 100% !important;
}

body.sidebar-collapsed #quartz-body {
  grid-template-columns: 0 1fr 0 !important;
  padding-left: 8vw !important;
  padding-right: 8vw !important;
  box-sizing: border-box !important;
}

@media (max-width: 800px) {
  .sidebar-toggle-btn {
    display: none;
  }
}
`

SidebarToggle.afterDOMLoaded = `
  const sidebarIcon = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="9" y1="3" x2="9" y2="21"/><rect class="sidebar-icon-panel" x="3" y="3" width="6" height="18" rx="3"/></svg>'

  function measureSidebar() {
    const sidebar = document.querySelector('.left.sidebar')
    if (sidebar) {
      const collapsed = document.body.classList.contains('sidebar-collapsed')
      if (collapsed) document.body.classList.remove('sidebar-collapsed')
      const width = sidebar.getBoundingClientRect().width
      document.documentElement.style.setProperty('--sidebar-width', width + 'px')
      if (collapsed) document.body.classList.add('sidebar-collapsed')
    }
  }

  function restoreState() {
    if (localStorage.getItem('sidebar-collapsed') === 'true') {
      document.body.classList.add('sidebar-collapsed')
    }
  }

  function ensureButton() {
    if (document.querySelector('.sidebar-toggle-btn')) return

    const btn = document.createElement('button')
    btn.className = 'sidebar-toggle-btn'
    btn.title = '사이드바 접기/펼치기'
    btn.innerHTML = sidebarIcon

    btn.addEventListener('click', () => {
      document.body.classList.toggle('sidebar-collapsed')
      const collapsed = document.body.classList.contains('sidebar-collapsed')
      localStorage.setItem('sidebar-collapsed', String(collapsed))
    })

    document.body.appendChild(btn)
  }

  // 초기 실행
  measureSidebar()
  restoreState()
  ensureButton()

  // SPA 네비게이션 후에도 버튼·상태 유지
  document.addEventListener('nav', () => {
    restoreState()
    measureSidebar()
    ensureButton()
  })
`

export default (() => SidebarToggle) satisfies QuartzComponentConstructor
