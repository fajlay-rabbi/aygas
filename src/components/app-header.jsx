import { useAuth } from "@/app/context/auth-context"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Truck, QrCode, Package, Users, LogOut, User, Menu, X, ChevronDown } from "lucide-react"
import { useState, useRef, useEffect } from "react"

const menuItems = [
  { label: "Queue", href: "/queue", icon: LayoutDashboard, roles: ["ADMIN", "GATE", "OPS", "GUARD", "VIEWER"] },
  { label: "Intake", href: "/intake", icon: Truck, roles: ["ADMIN", "GATE", "OPS"] },
  { label: "Scanning", href: "/scan", icon: QrCode, roles: ["ADMIN", "GATE", "OPS"] },
  { label: "Orders", href: "/orders", icon: Package, roles: ["ADMIN", "OPS", "LND", "FINANCE"] },
  { label: "Users", href: "/admin", icon: Users, roles: ["ADMIN"] },
]

export function AppHeader() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileRef = useRef(null)

  const visibleItems = menuItems.filter((item) => item.roles.includes(user?.role))

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <>
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-card shadow-sm">
        <div className="flex items-center justify-between h-16 px-4 md:px-6">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-lg font-bold text-primary-foreground">VTT</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-foreground">Plant Gate</h1>
              <p className="text-xs text-muted-foreground">Orchestration</p>
            </div>
          </div>

          {/* Desktop Navigation - Center */}
          <nav className="hidden md:flex items-center gap-1 flex-1 justify-center mx-8">
            {visibleItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Button
                  key={item.href}
                  onClick={() => router.push(item.href)}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  className={`gap-2 ${
                    isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden lg:inline">{item.label}</span>
                </Button>
              )
            })}
          </nav>

          {/* Right Section - User Profile and Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* User Profile Dropdown */}
            <div className="relative" ref={profileRef}>
              <Button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                variant="ghost"
                size="sm"
                className="gap-2 text-foreground hover:bg-secondary"
              >
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="w-4 h-4 text-primary" />
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium text-foreground">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.role}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </Button>

              {/* Profile Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-2">
                  <div className="px-4 py-2 border-b border-border">
                    <p className="text-sm font-medium text-foreground">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.role}</p>
                  </div>
                  <Button
                    onClick={() => {
                      router.push("/profile")
                      setIsProfileOpen(false)
                    }}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start gap-2 text-foreground hover:bg-secondary rounded-none"
                  >
                    <User className="w-4 h-4" />
                    Profile & Settings
                  </Button>
                  <Button
                    onClick={handleLogout}
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start gap-2 text-destructive hover:bg-destructive/10 rounded-none"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <Button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              variant="ghost"
              size="sm"
              className="md:hidden text-foreground"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-card">
            <nav className="flex flex-col gap-1 p-4">
              {visibleItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Button
                    key={item.href}
                    onClick={() => {
                      router.push(item.href)
                      setIsMobileMenuOpen(false)
                    }}
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={`justify-start gap-3 ${
                      isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                )
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
