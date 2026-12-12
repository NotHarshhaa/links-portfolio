import { LinkDirectory } from '@/components/link-directory'
import { Profile } from '@/components/profile'

export default function HomePage() {
  return (
    <main className="mx-auto grid w-full max-w-6xl gap-4 px-4 pt-6 sm:px-6 sm:pt-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14 lg:pt-0">
      <div className="lg:pt-12">
        <Profile />
      </div>
      <LinkDirectory />
    </main>
  )
}
