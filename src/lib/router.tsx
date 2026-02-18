import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

type RouterContextValue = {
  pathname: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterContextValue | null>(null)

function normalizePathname(pathname: string) {
  if (!pathname) return '/'
  if (!pathname.startsWith('/')) return `/${pathname}`
  return pathname
}

export function Router({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState(() => normalizePathname(window.location.pathname))

  useEffect(() => {
    const onPopState = () => setPathname(normalizePathname(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const value = useMemo<RouterContextValue>(() => {
    return {
      pathname,
      navigate: (to: string) => {
        const next = normalizePathname(to)
        if (next === normalizePathname(window.location.pathname)) return
        window.history.pushState({}, '', next)
        setPathname(next)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      },
    }
  }, [pathname])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const ctx = useContext(RouterContext)
  if (!ctx) throw new Error('useRouter must be used within <Router>')
  return ctx
}

export function Link({
  to,
  className,
  children,
  'aria-label': ariaLabel,
}: {
  to: string
  className?: string
  children: React.ReactNode
  'aria-label'?: string
}) {
  const { navigate } = useRouter()

  return (
    <a
      href={to}
      aria-label={ariaLabel}
      className={className}
      onClick={(e) => {
        // allow: open in new tab, copy link, etc.
        if (e.defaultPrevented) return
        if (e.button !== 0) return
        if (e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return
        const href = (e.currentTarget.getAttribute('href') ?? to).toString()
        if (!href.startsWith('/')) return
        e.preventDefault()
        navigate(href)
      }}
    >
      {children}
    </a>
  )
}

export function Route({ path, element }: { path: string; element: React.ReactNode }) {
  const { pathname } = useRouter()
  const current = normalizePathname(pathname)
  const target = normalizePathname(path)
  if (current !== target) return null
  return <>{element}</>
}

