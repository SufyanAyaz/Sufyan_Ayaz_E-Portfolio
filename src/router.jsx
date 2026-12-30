import { createContext, useContext, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { softly, toTop } from './smooth.js'

export const ROUTES = ['home', 'experience', 'projects', 'education', 'contact']

const read = () => {
  const name = location.pathname.replace(/^\/|\/$/g, '')
  return ROUTES.includes(name) ? name : 'home'
}
export const hrefFor = (to) => (to === 'home' ? '/' : `/${to}`)

const Ctx = createContext({ route: 'home', go: () => {} })
export const useRoute = () => useContext(Ctx)

export function Router({ children }) {
  const [route, setRoute] = useState(read)

  const show = (next) => softly(() => {
    flushSync(() => setRoute(next))
    toTop()
  }, 'page')

  const go = (to) => {
    if (to !== read()) history.pushState(null, '', hrefFor(to))
    show(to)
    requestAnimationFrame(() => document.querySelector('main')?.focus({ preventScroll: true }))
  }

  useEffect(() => {
    const sync = () => show(read())
    addEventListener('popstate', sync)
    return () => removeEventListener('popstate', sync)
  }, [])

  return <Ctx.Provider value={{ route, go }}>{children}</Ctx.Provider>
}

export function Link({ to, children, ...rest }) {
  const { route, go } = useRoute()
  const click = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
    e.preventDefault()
    go(to)
  }
  return (
    <a href={hrefFor(to)} onClick={click} aria-current={route === to ? 'page' : undefined} {...rest}>
      {children}
    </a>
  )
}
