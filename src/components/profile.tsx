import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { PageActions } from '@/components/page-actions'
import { TrackedLink } from '@/components/tracked-link'
import { CONTACTS, PROFILE, SOCIALS } from '@/data/links'

export function Profile() {
  return (
    <aside className="panel no-scrollbar relative flex flex-col overflow-hidden rounded-3xl lg:sticky lg:top-4 lg:h-[calc(100dvh-2rem)] lg:overflow-y-auto">
      {/* The portrait's teal backdrop fades into the panel: sideways on phones, downwards on desktop */}
      <Image
        src={PROFILE.avatar}
        alt=""
        width={704}
        height={704}
        priority
        sizes="(min-width: 1024px) 352px, 60vw"
        className="absolute top-0 right-0 h-64 w-3/5 max-w-72 object-cover object-top mask-l-from-60% mask-b-from-70% lg:relative lg:h-auto lg:min-h-44 lg:w-full lg:max-w-none lg:flex-1 lg:mask-l-from-100% lg:mask-b-from-60%"
      />
      <div className="absolute top-4 left-4 z-10 lg:right-4 lg:left-auto">
        <PageActions />
      </div>

      <div className="relative flex min-h-68 flex-col justify-end p-5 pb-0 sm:p-6 sm:pb-0 lg:-mt-14 lg:min-h-0">
        <h1 className="max-w-[9ch] text-4xl leading-[1.02] font-semibold lg:max-w-none">
          {PROFILE.name}
        </h1>
        <p className="mt-2.5 max-w-[24ch] text-muted-foreground lg:max-w-none">{PROFILE.role}</p>
      </div>

      <div className="p-5 sm:p-6">
        <ul className="grid gap-x-6 border-t border-border max-lg:grid-cols-2">
          {CONTACTS.map(({ title, url, icon: Icon }) => (
            <li key={url} className="border-b border-border">
              <TrackedLink
                href={url}
                linkTitle={title}
                className="group flex min-h-12 items-center gap-3 text-lg font-medium hover:text-signal"
              >
                <Icon className="size-5 text-signal" />
                {title}
                <ArrowUpRight
                  aria-hidden
                  className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal"
                />
              </TrackedLink>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex justify-between gap-2">
          {SOCIALS.map(({ title, url, icon: Icon }) => (
            <li key={url}>
              <TrackedLink
                href={url}
                linkTitle={title}
                aria-label={title}
                title={title}
                className="flex size-12 items-center justify-center rounded-full bg-card transition-colors hover:bg-signal hover:text-signal-foreground"
              >
                <Icon className="size-5" />
              </TrackedLink>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
