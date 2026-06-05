'use client'

import { createContext, useContext, useState } from 'react'

interface ModalContextType {
  isBookDemoOpen: boolean
  setIsBookDemoOpen: (open: boolean) => void
  isVideoOpen: boolean
  setIsVideoOpen: (open: boolean) => void
  isContactOpen: boolean
  setIsContactOpen: (open: boolean) => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isBookDemoOpen, setIsBookDemoOpen] = useState(false)
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <ModalContext.Provider
      value={{
        isBookDemoOpen,
        setIsBookDemoOpen,
        isVideoOpen,
        setIsVideoOpen,
        isContactOpen,
        setIsContactOpen
      }}
    >
      {children}
    </ModalContext.Provider>
  )
}

export function useModals() {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useModals must be used within ModalProvider')
  }
  return context
}
