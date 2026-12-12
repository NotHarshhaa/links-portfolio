import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { PageActions } from '@/components/page-actions'
import { TrackedLink } from '@/components/tracked-link'
import { CONTACTS, PROFILE, SOCIALS } from '@/data/links'

export function Profile() {
  return (
    <aside className="lg:sticky lg:top-12 lg:self-start">
      <div className="flex items-start justify-between gap-4">
        <Image
          src={PROFILE.avatar}
          alt=""
          width={88}
          height={88}
          priority
          className="size-22 rounded-3xl object-cover"
        />
        <PageActions />
      </div>

      <h1 className="mt-5 text-3xl leading-tight font-semibold">{PROFILE.name}</h1>
      <p className="mt-1.5 text-muted-foreground">{PROFILE.role}</p>

      <ul className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
        {CONTACTS.map(({ title, url, icon: Icon }) => (
          <li key={url} className="border-b border-border last:border-b-0">
            <TrackedLink
              href={url}
              linkTitle={title}
              className="group flex min-h-12 items-center gap-3 px-4 font-medium transition-colors hover:bg-muted focus-visible:-outline-offset-2"
            >
              <Icon className="size-5 text-signal" />
              {title}
              <ArrowUpRight
                aria-hidden
                className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </TrackedLink>
          </li>
        ))}
      </ul>

      <ul className="mt-3 grid grid-cols-5 gap-2">
        {SOCIALS.map(({ title, url, icon: Icon }) => (
          <li key={url}>
            <TrackedLink
              href={url}
              linkTitle={title}
              aria-label={title}
              title={title}
              className="flex h-12 items-center justify-center rounded-2xl border border-border bg-card text-muted-foreground transition-colors hover:border-signal hover:text-signal"
            >
              <Icon className="size-5" />
            </TrackedLink>
          </li>
        ))}
      </ul>
    </aside>
  )
}
