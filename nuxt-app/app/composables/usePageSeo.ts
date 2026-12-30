import { site } from '~/data/site'

/** Title, description, canonical and social tags for one page. */
export function usePageSeo(path: string, title: string, description: string) {
  const url = site.url + (path === '/' ? '' : `${path.replace(/^\//, '')}/`)
  useHead({ link: [{ rel: 'canonical', href: url }] })
  useSeoMeta({
    title, description,
    ogTitle: title, ogDescription: description, ogUrl: url,
    twitterTitle: title, twitterDescription: description
  })
}
