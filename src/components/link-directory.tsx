'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { TrackedLink } from '@/components/tracked-link'
import { SECTIONS } from '@/data/links'
import { cn } from '@/lib/utils'
import type { LinkItem } from '@/types'

const FILTERS = [{ id: 'all', label: 'All' }, ...SECTIONS]

const hostname = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '')

export function LinkDirectory() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Results change height, so return to their start if the visitor has scrolled past it
  const showFirstResult = () => {
    const root = rootRef.current
    if (root && root.getBoundingClientRect().top < 0) root.scrollIntoView()
  }

  // "/" jumps to search from anywhere on the page
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return
      if (document.activeElement === inputRef.current) return
      event.preventDefault()
      inputRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const term = query.trim().toLowerCase()
  const sections = SECTIONS.filter(({ id }) => filter === 'all' || filter === id)
    .map((section) => ({
      ...section,
      links: section.links.filter(({ title, url, description = '' }) =>
        `${title} ${url} ${description}`.toLowerCase().includes(term)
      )
    }))
    .filter(({ links }) => links.length > 0)

  const reset = () => {
    setQuery('')
    setFilter('all')
    inputRef.current?.focus()
  }

  return (
    <div ref={rootRef} className="min-w-0">
      <div className="sticky top-0 z-10 -mx-3 bg-background px-3 pt-3 pb-3 sm:-mx-4 sm:px-4 lg:mx-0 lg:px-0 lg:pt-4">
        <div className="relative">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-muted-foreground"
          />
          <input
            ref={inputRef}
            type="text"
            inputMode="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              showFirstResult()
            }}
            onKeyDown={(event) => event.key === 'Escape' && setQuery('')}
            placeholder="Search links"
            aria-label="Search links"
            className="h-14 w-full rounded-full border border-input bg-background pr-14 pl-13 text-lg placeholder:text-muted-foreground"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              aria-label="Clear search"
              className="absolute top-1.5 right-1.5 flex size-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="no-scrollbar -mx-3 mt-3 flex gap-2 overflow-x-auto px-3 py-1 sm:mx-0 sm:px-0.5"
        >
          {FILTERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={(event) => {
                setFilter(id)
                showFirstResult()
                event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
              }}
              className={cn(
                'h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors',
                filter === id
                  ? 'border-transparent bg-primary text-primary-foreground'
                  : 'border-transparent bg-muted text-foreground hover:bg-border'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-14 pt-8 pb-16">
        {sections.map(({ id, label, links }) => (
          <section key={id} aria-labelledby={id}>
            <h2 id={id} className="mb-4 text-2xl font-semibold sm:text-3xl">
              {label}
            </h2>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {links.map((link) => (
                <LinkRow key={link.url} {...link} />
              ))}
            </ul>
          </section>
        ))}

        {sections.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border px-6 py-14 text-center">
            <p className="font-medium">No links match “{query.trim()}”</p>
            <button
              type="button"
              onClick={reset}
              className="mt-3 min-h-11 px-3 text-signal underline underline-offset-4"
            >
              Show all links
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function LinkRow({ title, url, icon: Icon, description }: LinkItem) {
  return (
    <li className="border-t border-border">
      <TrackedLink
        href={url}
        linkTitle={title}
        className="group flex h-full items-start gap-4 py-4"
      >
        <Icon className="mt-0.5 size-5.5 shrink-0 text-signal" />
        <span className="min-w-0 flex-1">
          <span className="block text-lg leading-snug font-medium text-pretty group-hover:text-signal group-hover:underline group-hover:underline-offset-4">
            {title}
          </span>
          <span className="mt-1 block leading-snug text-muted-foreground [overflow-wrap:anywhere]">
            {description ?? hostname(url)}
          </span>
        </span>
        <ArrowUpRight
          aria-hidden
          className="mt-1 size-4.5 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal"
        />
      </TrackedLink>
    </li>
  )
}
