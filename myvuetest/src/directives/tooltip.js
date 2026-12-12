// 全局悬停提示：在元素上写 v-tip="'说明文字'" 即可
const SHOW_DELAY = 120
const GAP = 10
const EDGE = 10

let tipEl = null
let activeTarget = null
let showTimer = 0

function ensureTooltip() {
  if (tipEl) return tipEl

  tipEl = document.createElement('div')
  tipEl.className = 'app-tooltip'
  tipEl.setAttribute('role', 'tooltip')
  tipEl.dataset.placement = 'top'
  document.body.appendChild(tipEl)
  return tipEl
}

// 优先显示在元素上方，空间不足时翻到下方，并保证不超出视口
function place() {
  if (!tipEl || !activeTarget) return

  const rect = activeTarget.getBoundingClientRect()
  const box = tipEl.getBoundingClientRect()
  const below = rect.top - box.height - GAP < EDGE

  let top = below ? rect.bottom + GAP : rect.top - box.height - GAP
  if (top + box.height > window.innerHeight - EDGE) {
    top = Math.max(EDGE, window.innerHeight - box.height - EDGE)
  }

  let left = rect.left + rect.width / 2 - box.width / 2
  left = Math.min(Math.max(EDGE, left), window.innerWidth - box.width - EDGE)

  tipEl.dataset.placement = below ? 'bottom' : 'top'
  tipEl.style.top = `${Math.round(top)}px`
  tipEl.style.left = `${Math.round(left)}px`

  // 小箭头始终对准目标中心
  const arrowX = Math.min(Math.max(rect.left + rect.width / 2 - left, 12), box.width - 12)
  tipEl.style.setProperty('--tip-arrow-x', `${Math.round(arrowX)}px`)
}

function watchViewport(on) {
  if (on) {
    window.addEventListener('scroll', onViewportChange, true)
    window.addEventListener('resize', onViewportChange)
  } else {
    window.removeEventListener('scroll', onViewportChange, true)
    window.removeEventListener('resize', onViewportChange)
  }
}

function onViewportChange() {
  if (!activeTarget) return
  if (!activeTarget.isConnected) {
    hide()
    return
  }
  place()
}

function show(target) {
  const text = target.__tipText
  if (!text) return

  const el = ensureTooltip()
  el.textContent = text
  el.classList.add('is-visible')
  activeTarget = target
  place()
  watchViewport(true)
}

function hide() {
  clearTimeout(showTimer)
  showTimer = 0

  if (!activeTarget) return
  activeTarget = null
  if (tipEl) tipEl.classList.remove('is-visible')
  watchViewport(false)
}

function queueShow(target, delay = SHOW_DELAY) {
  if (activeTarget === target) return
  clearTimeout(showTimer)
  if (activeTarget) hide()
  showTimer = setTimeout(() => show(target), delay)
}

function bind(el) {
  el.__tipEnter = () => queueShow(el)
  el.__tipLeave = () => {
    if (activeTarget === el) hide()
    else clearTimeout(showTimer)
  }
  el.__tipFocus = () => queueShow(el, 0)
  el.__tipBlur = () => {
    if (activeTarget === el) hide()
    else clearTimeout(showTimer)
  }
  el.__tipPress = () => hide()

  el.addEventListener('mouseenter', el.__tipEnter)
  el.addEventListener('mouseleave', el.__tipLeave)
  el.addEventListener('focusin', el.__tipFocus)
  el.addEventListener('focusout', el.__tipBlur)
  el.addEventListener('pointerdown', el.__tipPress)
}

function unbind(el) {
  el.removeEventListener('mouseenter', el.__tipEnter)
  el.removeEventListener('mouseleave', el.__tipLeave)
  el.removeEventListener('focusin', el.__tipFocus)
  el.removeEventListener('focusout', el.__tipBlur)
  el.removeEventListener('pointerdown', el.__tipPress)
}

export const tooltip = {
  mounted(el, binding) {
    el.__tipText = typeof binding.value === 'string' ? binding.value : ''
    bind(el)
  },
  updated(el, binding) {
    el.__tipText = typeof binding.value === 'string' ? binding.value : ''

    if (activeTarget !== el) return
    if (!el.__tipText) {
      hide()
    } else {
      tipEl.textContent = el.__tipText
      place()
    }
  },
  unmounted(el) {
    unbind(el)
    if (activeTarget === el) hide()
    el.__tipText = ''
  },
}
