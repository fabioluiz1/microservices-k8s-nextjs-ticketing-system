import Link from "next/link"
import styles from './styles.module.sass'

interface PageHeaderProps {
  currentUser: { email: string } | null
}

export function PageHeader(props: PageHeaderProps) {
  const { currentUser } = props

  return (
    <nav className={styles.navbar}>
      <Link href="/">Home</Link>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        {!currentUser && (
          <>
            <Link href="/auth/signin">Signin</Link>
            <Link href="/auth/signin">Signup</Link>
          </>
        )}
        {currentUser && <a href="/auth/signout">Signout</a>}
      </div>
    </nav>
  )
}