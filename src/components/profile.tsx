import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { OpenToWork } from '@/components/open-to-work'
import { PageActions } from '@/components/page-actions'
import { TrackedLink } from '@/components/tracked-link'
import { CONTACTS, PROFILE, SOCIALS } from '@/data/links'

export function Profile() {
  return (
    <aside className="panel no-scrollbar relative flex flex-col overflow-hidden rounded-3xl lg:sticky lg:top-4 lg:h-[min(calc(100dvh-2rem),56rem)] lg:overflow-y-auto">
      <div className="relative flex items-center gap-5 p-5 pb-0 sm:p-6 sm:pb-0 tall:min-h-0 tall:flex-1 tall:flex-col tall:items-stretch tall:gap-6">
        <div className="relative size-36 shrink-0 sm:max-lg:size-44 tall:mr-13 tall:size-auto tall:min-h-36 tall:flex-1">
          <OpenToWork>
            <Image
              src={PROFILE.avatar}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 304px, 176px"
              className="shape-cookie object-contain"
            />
          </OpenToWork>
        </div>
        <div className="min-w-0 pt-13 tall:pt-0">
          <h1 className="text-3xl leading-[1.05] font-semibold sm:max-lg:text-4xl tall:text-4xl">{PROFILE.name}</h1>
          <p className="mt-2 text-muted-foreground">{PROFILE.role}</p>
        </div>
      </div>
      <div className="absolute top-4 right-4 z-10">
        <PageActions />
      </div>

      <div className="p-5 sm:p-6">
        <ul className="group-list max-lg:grid-cols-2">
          {CONTACTS.map(({ title, url, icon: Icon }) => (
            <li key={url} className="max-lg:last:odd:col-span-2">
              <TrackedLink
                href={url}
                linkTitle={title}
                className="state-layer flex min-h-13 items-center gap-3 px-4 font-medium"
              >
                <Icon className="size-5 text-signal" />
                {title}
                <ArrowUpRight aria-hidden className="ml-auto size-4 text-muted-foreground" />
              </TrackedLink>
            </li>
          ))}
        </ul>

        <ul className="mt-4 flex justify-between gap-2">
          {SOCIALS.map(({ title, url, icon: Icon }) => (
            <li key={url}>
              <TrackedLink
                href={url}
                linkTitle={title}
                aria-label={title}
                title={title}
                className="flex size-12 items-center justify-center rounded-3xl bg-tonal text-tonal-foreground transition-[background-color,color,border-radius] duration-200 hover:rounded-2xl hover:bg-signal hover:text-signal-foreground active:rounded-xl"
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
