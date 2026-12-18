import { type ComponentType } from 'react'

export interface LinkItem {
  title: string
  url: string
  icon: ComponentType<{ className?: string }>
  description?: string
}

export interface LinkSection {
  id: string
  label: string
  icon: ComponentType<{ className?: string }>
  links: LinkItem[]
}
