import { Navigate, useLocation } from '@solidjs/router'
import { pages } from 'virtual:docs'

// /docs opens the first page.
export default function DocsIndex() {
  const location = useLocation()
  return <Navigate href={`/docs/${pages[0]?.slug ?? ''}/${location.search}${location.hash}`} />
}
