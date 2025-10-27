import { useAuth } from "./context/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function Home() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/queue")
    } else {
      router.push("/login")
    }
  }, [isAuthenticated, router])

  return null
}
