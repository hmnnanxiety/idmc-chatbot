import { createContext, useContext } from 'react'

type SidebarContextValue = {
  open: boolean
  openMobile: boolean
  isMobile: boolean
  setOpenMobile: (open: boolean) => void
  toggleSidebar: () => void
}

export const SidebarContext = createContext<SidebarContextValue | null>(null)

export function useSidebar() {
  const context = useContext(SidebarContext)
  if (!context) throw new Error('Sidebar requires SidebarProvider')
  return context
}
