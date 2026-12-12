import { LinkDirectory } from '@/components/link-directory'
import { Profile } from '@/components/profile'

export default function HomePage() {
  return (
    <main className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 p-3 sm:p-4 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-14 xl:gap-20">
      <Profile />
      <LinkDirectory />
    </main>
  )
}
