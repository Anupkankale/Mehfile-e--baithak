/** Title, description, canonical and social tags for one page. */
export function usePageSeo(path: string, title: string, description: string) {
  const url = useRuntimeConfig().public.siteUrl + (path === '/' ? '' : `${path.replace(/^\//, '')}/`)
  useHead({ link: [{ rel: 'canonical', href: url }] })
  useSeoMeta({
    title, description,
    ogTitle: title, ogDescription: description, ogUrl: url,
    twitterTitle: title, twitterDescription: description
  })
}
