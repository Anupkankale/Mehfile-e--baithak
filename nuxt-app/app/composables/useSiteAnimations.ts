import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initFloatingNotes } from '~/animations/floatingNotes'
import { initHero } from '~/animations/hero'
import { initReveals } from '~/animations/reveals'
import { initCouplet } from '~/animations/couplet'

function useGsap(setup: (reduce: boolean, stops: Array<() => void>) => void) {
  let ctx: gsap.Context | undefined
  const stops: Array<() => void> = []
  const refresh = () => ScrollTrigger.refresh()

  onMounted(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ctx = gsap.context(() => setup(reduce, stops))
    window.addEventListener('resize', refresh)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', refresh)
    stops.forEach(stop => stop())
    ctx?.revert()
    // otherwise ScrollTrigger puts the old page's scroll position back on the new page
    ScrollTrigger.clearScrollMemory()
  })
}

/** Scroll and hero animations. Call once in every page; each part runs only if its section is there. */
export function usePageAnimations() {
  useGsap((reduce, stops) => {
    if (document.getElementById('title')) stops.push(initHero(reduce))
    initReveals(reduce)
    if (document.getElementById('couplet')) stops.push(initCouplet(reduce))
  })
}

/** Background notes and footer heart: they live in the layout and survive page changes. */
export function useLayoutAnimations() {
  useGsap((reduce) => {
    initFloatingNotes(reduce)
    if (!reduce) gsap.to('#heart', { scale: 1.25, duration: 0.34, repeat: -1, yoyo: true, repeatDelay: 0.85, ease: 'power2.out', transformOrigin: '50% 50%' })
  })
}
