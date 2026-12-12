'use client'

import type { AnchorHTMLAttributes } from 'react'
import { trackClick } from '@/lib/track'

interface TrackedLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  linkTitle: string
}

export function TrackedLink({ href, linkTitle, children, ...props }: TrackedLinkProps) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={() => trackClick(href, linkTitle)}
      {...props}
    >
      {children}
    </a>
  )
}
