/**
 * Utility functions for smooth scrolling behavior
 */

export const scrollToElement = (
  elementId: string,
  options: {
    offset?: number
    behavior?: ScrollBehavior
    focus?: boolean
  } = {}
) => {
  const {
    offset = 100, // Default offset for fixed header
    behavior,
    focus = true
  } = options

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const resolvedBehavior: ScrollBehavior =
    behavior ?? (reduceMotion ? 'auto' : 'smooth')

  const performScroll = (element: HTMLElement) => {
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.scrollY - offset

    window.scrollTo({
      top: offsetPosition,
      behavior: resolvedBehavior
    })

    // Update URL without triggering scroll
    window.history.pushState(null, '', `#${elementId}`)

    // Focus the element for accessibility
    if (focus) {
      if (!element.hasAttribute('tabindex')) {
        element.setAttribute('tabindex', '-1')
      }
      setTimeout(() => {
        element.focus({ preventScroll: true })
      }, resolvedBehavior === 'smooth' ? 500 : 0)
    }
  }

  const element = document.getElementById(elementId)
  if (element) {
    performScroll(element)
    return
  }

  // Section may be hidden behind an active filter or search query — ask HomePage to reveal it
  window.dispatchEvent(
    new CustomEvent('app:reveal-section', { detail: { id: elementId } })
  )

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const revealed = document.getElementById(elementId)
      if (revealed) {
        performScroll(revealed)
      }
    })
  })
}

export const handleAnchorClick = (
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string
) => {
  if (href.startsWith('#')) {
    e.preventDefault()
    const elementId = href.substring(1)
    scrollToElement(elementId)
  }
}
