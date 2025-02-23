'use client'

import { useUser } from "./user-provider"

export default function Home() {
  const { currentUser } = useUser()

  return (
    <h1>
      {!currentUser
        ? 'Not signed in'
        : <>Current user: {currentUser?.email}</>}
    </h1>
  )
}
