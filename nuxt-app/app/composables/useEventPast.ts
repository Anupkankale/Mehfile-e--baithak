import { featuredEvent } from '~/data/site'

/** True once the featured event is over, so the site stops selling it. */
export function useEventPast() {
  const past = useState('event-past', () => Date.now() > Date.parse(featuredEvent.endISO))
  // Prerendered pages carry the build-time answer: check again in the browser.
  onMounted(() => { past.value = Date.now() > Date.parse(featuredEvent.endISO) })
  return past
}
