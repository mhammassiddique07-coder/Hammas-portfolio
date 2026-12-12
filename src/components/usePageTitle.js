import { useEffect } from 'react'
import { site } from '../data/site'

export default function usePageTitle(title) {
  useEffect(() => {
    const siteTitle = `${site.shortName} | ${site.role} in ${site.city.split(',')[0]}`
    document.title = title ? `${title} | ${site.shortName}` : siteTitle
  }, [title])
}
