import { NextResponse } from 'next/server'

export const revalidate = 3600

const GITHUB_USERNAME = 'NotHarshhaa'
const CACHE_SECONDS = 3600

export async function GET() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'links-portfolio',
        },
        next: { revalidate: CACHE_SECONDS },
        signal: AbortSignal.timeout(5000),
      }
    )

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Could not load GitHub profile' },
        { status: 502 }
      )
    }

    const profile: { followers?: unknown } = await response.json()
    if (typeof profile.followers !== 'number') {
      return NextResponse.json(
        { error: 'GitHub profile did not include a follower count' },
        { status: 502 }
      )
    }

    return NextResponse.json(
      { followers: profile.followers },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    )
  } catch {
    return NextResponse.json(
      { error: 'Could not load GitHub profile' },
      { status: 503 }
    )
  }
}
