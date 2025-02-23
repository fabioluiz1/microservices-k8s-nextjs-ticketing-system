'use client'

import { createContext, useContext, ReactNode } from 'react'

interface User {
  email: string
  id: string
}

interface UserContextType {
  currentUser: User | null
}

const UserContext = createContext<UserContextType | undefined>(undefined)

interface UserProviderProps {
  children: ReactNode
  initialUser: User | null
}

export function UserProvider(props: UserProviderProps) {
  const { children, initialUser } = props
  return (
    <UserContext.Provider value={{ currentUser: initialUser }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}