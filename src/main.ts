import '@/assets/css/common.css'
import '@/assets/css/toast.css'

import '@/assets/css/layout/var.css'
import '@/assets/css/layout/default.css'
import '@/assets/css/layout/card.css'
import '@/assets/css/layout/immersive.css'

import '@/assets/css/theme/color.css'
import '@/assets/css/theme/_sakura.css'
import '@/assets/css/theme/_purple.css'
import '@/assets/css/theme/_ink.css'
import '@/assets/css/theme/_cyan.css'
import '@/assets/css/theme/_blue.css'
import '@/assets/css/theme/bg.css'

import '@/assets/css/content.css'
import 'katex/dist/katex.min.css'

import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes, setRouter } from './router'
import { bindLoading } from './composables/pheader'

// 第三参是 ViteSSG 的 app 创建回调：拿到内部 router 实例并持有，供模块级 ts 复用
export const createApp = ViteSSG(App, { routes }, ({ router }) => {
  setRouter(router)
  bindLoading(router)
})

/*
 * dev 期改 docs 下的 md 会整页刷新：记录刷新前的阅读位置，加载后恢复，
 *   方便边改文章边对照；构建产物里 import.meta.hot 为 undefined，整段不会执行
 */
if (import.meta.hot && typeof window !== 'undefined') {
  const SCROLL_KEY = 'dev-scroll'
  // 交给这里恢复，避免浏览器原生滚动还原和异步正文的挂载时机打架
  window.history.scrollRestoration = 'manual'

  // 刷新前同时记录桌面端（.main 内部滚动）和移动端（window 滚动）的位置
  const saveScroll = (): void => {
    const area = document.querySelector<HTMLElement>('.main')
    sessionStorage.setItem(
      SCROLL_KEY,
      JSON.stringify({
        path: location.pathname + location.search,
        main: area?.scrollTop ?? 0,
        win: window.scrollY,
      }),
    )
  }
  // pagehide 比 beforeunload 更可靠（部分场景下 beforeunload 不触发），两者都挂
  window.addEventListener('pagehide', saveScroll)
  window.addEventListener('beforeunload', saveScroll)

  // 正文是异步组件，刚挂载时高度不够会把 scrollTop 夹回去，
  //   所以逐帧重试，直到位置生效或约 5 秒后放弃
  const restoreScroll = (): void => {
    const raw = sessionStorage.getItem(SCROLL_KEY)
    if (!raw) return
    sessionStorage.removeItem(SCROLL_KEY)
    let saved: { path: string; main: number; win: number }
    try {
      saved = JSON.parse(raw)
    } catch {
      return
    }
    // 路径变了说明不是同一篇文章，不恢复
    if (saved.path !== location.pathname + location.search) return

    let tries = 0
    const apply = (): void => {
      const area = document.querySelector<HTMLElement>('.main')
      if (area) area.scrollTop = saved.main
      window.scrollTo(0, saved.win)
      // 正文还没挂载时 area 为 null，不能当成已恢复，否则会过早退出循环
      const mainDone = !saved.main || (!!area && Math.abs(area.scrollTop - saved.main) < 2)
      const winDone = !saved.win || Math.abs(window.scrollY - saved.win) < 2
      if ((!mainDone || !winDone) && ++tries < 300) requestAnimationFrame(apply)
    }
    requestAnimationFrame(apply)
  }

  restoreScroll()
}
