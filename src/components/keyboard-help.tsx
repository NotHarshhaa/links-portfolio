'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'
import { Frame, FrameBody, FrameHeader } from '@/components/frame'
import { isAnyModalOpen, triggerModal, useActiveModal } from '@/hooks/use-modals'

const shortcuts = [
  { keys: '⌘ K', action: 'Open command palette' },
  { keys: '` / Ctrl `', action: 'Open edge node terminal' },
  { keys: 'Q', action: 'Open QR & conference pass' },
  { keys: '/', action: 'Jump to a link' },
  { keys: 'F', action: 'Focus search' },
  { keys: '?', action: 'Show this help' },
  { keys: 'Esc', action: 'Close overlays' }
]

export function KeyboardHelp() {
  const { activeModal, closeModal } = useActiveModal()
  const open = activeModal === 'help'

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const typing =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable

      if (typing) return

      if ((e.key === '?' || (e.shiftKey && e.key === '/')) && !e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        if (open) closeModal()
        else if (!isAnyModalOpen()) triggerModal('help')
      } else if (e.key === 'Escape' && open) {
        closeModal()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, closeModal])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-background/70 px-4 backdrop-blur-sm"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard shortcuts"
    >
      <Frame className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <FrameHeader label="Shortcuts">
          <button
            type="button"
            onClick={closeModal}
            className="inline-flex items-center gap-1 border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Close shortcuts"
          >
            <X className="size-3 sm:hidden" />
            <span>ESC</span>
          </button>
        </FrameHeader>
        <FrameBody className="p-0 sm:p-0">
          <ul>
            {shortcuts.map((item, index) => (
              <li
                key={item.action}
                className={
                  index < shortcuts.length - 1
                    ? 'flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6'
                    : 'flex items-center justify-between gap-4 px-4 py-3 sm:px-6'
                }
              >
                <span className="text-sm">{item.action}</span>
                <kbd className="border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {item.keys}
                </kbd>
              </li>
            ))}
          </ul>
        </FrameBody>
      </Frame>
    </div>
  )
}
