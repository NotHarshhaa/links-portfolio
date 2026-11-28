'use client'

import { useEffect, useState } from 'react'

export type ModalType =
  | 'qr'
  | 'telemetry'
  | 'terminal'
  | 'palette'
  | 'help'
  | null

const EVENT_NAME = 'app:open-modal'

let currentModal: ModalType = null
let lockCount = 0
let savedOverflow = ''

/**
 * Ref-counted body scroll lock shared across modals and the mobile nav drawer
 * so closing one overlay never clobbers another overlay's scroll lock.
 */
export function acquireScrollLock() {
  if (typeof document === 'undefined') return
  if (lockCount === 0) {
    savedOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  lockCount += 1
}

export function releaseScrollLock() {
  if (typeof document === 'undefined' || lockCount === 0) return
  lockCount -= 1
  if (lockCount === 0) {
    document.body.style.overflow = savedOverflow
  }
}

export function isAnyModalOpen(): boolean {
  return currentModal !== null
}

export function triggerModal(modal: ModalType) {
  if (typeof window === 'undefined') return
  const next = modal
  if (next !== null && currentModal === null) {
    acquireScrollLock()
  } else if (next === null && currentModal !== null) {
    releaseScrollLock()
  }
  currentModal = next
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: next }))
}

export function useActiveModal() {
  const [activeModal, setActiveModal] = useState<ModalType>(() => currentModal)

  useEffect(() => {
    setActiveModal(currentModal)
    const handler = (event: Event) => {
      const custom = event as CustomEvent<ModalType>
      setActiveModal(custom.detail)
    }

    window.addEventListener(EVENT_NAME, handler)
    return () => window.removeEventListener(EVENT_NAME, handler)
  }, [])

  return {
    activeModal,
    openModal: (type: ModalType) => triggerModal(type),
    closeModal: () => triggerModal(null)
  }
}
