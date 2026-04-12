import { QuartzComponent, QuartzComponentConstructor } from "./types"

const SidebarToggle: QuartzComponent = () => {
  return null
}

SidebarToggle.css = `
.sidebar-toggle-btn {
  position: fixed;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 56px;
  border: 1px solid var(--lightgray);
  border-left: none;
  border-radius: 0 8px 8px 0;
  background: var(--light);
  cursor: pointer;
  font-size: 11px;
  color: var(--gray);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  transition: all 0.2s ease;
  opacity: 0.6;
}

.sidebar-toggle-btn:hover {
  opacity: 1;
  background: var(--lightgray);
  width: 24px;
}

body.sidebar-collapsed .left.sidebar {
  width: 0 !important;
  min-width: 0 !important;
  overflow: hidden;
  opacity: 0;
  padding: 0 !important;
  margin: 0 !important;
  transition: all 0.3s ease;
}

body:not(.sidebar-collapsed) .left.sidebar {
  transition: all 0.3s ease;
}

body.sidebar-collapsed .sidebar-toggle-btn {
  left: 0;
}

body:not(.sidebar-collapsed) .sidebar-toggle-btn {
  opacity: 0;
}

body:not(.sidebar-collapsed) .left.sidebar:hover ~ .sidebar-toggle-btn,
body:not(.sidebar-collapsed) .sidebar-toggle-btn:hover {
  opacity: 0.6;
}

@media (max-width: 800px) {
  .sidebar-toggle-btn {
    display: none;
  }
}
`

SidebarToggle.afterDOMLoaded = `
  // 기존 버튼이 있으면 제거 (SPA 네비게이션 대응)
  document.querySelectorAll('.sidebar-toggle-btn').forEach(el => el.remove())

  const btn = document.createElement('button')
  btn.className = 'sidebar-toggle-btn'
  btn.title = '사이드바 접기/펼치기'

  function updateBtn() {
    const collapsed = document.body.classList.contains('sidebar-collapsed')
    btn.innerHTML = collapsed ? '▶' : '◀'
  }

  btn.addEventListener('click', () => {
    document.body.classList.toggle('sidebar-collapsed')
    const collapsed = document.body.classList.contains('sidebar-collapsed')
    localStorage.setItem('sidebar-collapsed', String(collapsed))
    updateBtn()
  })

  // 이전 세션의 상태 복원
  if (localStorage.getItem('sidebar-collapsed') === 'true') {
    document.body.classList.add('sidebar-collapsed')
  }

  updateBtn()
  document.body.appendChild(btn)
`

export default (() => SidebarToggle) satisfies QuartzComponentConstructor
