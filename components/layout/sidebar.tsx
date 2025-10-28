"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useAuth } from "@/contexts/auth-context"
import { Home, Briefcase, Users, GraduationCap, FileText, CheckCircle, X, Settings } from "lucide-react"

interface SidebarProps {
  open: boolean
  setOpen: (open: boolean) => void
}

export default function Sidebar({ open, setOpen }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useAuth()

  const getNavigationItems = () => {
    const baseItems = [{ name: "Accueil", href: "/", icon: Home }]

    const roleSpecificItems = {
      admin: [
        { name: "Stages", href: "/internships", icon: Briefcase },
        { name: "Étudiants", href: "/students", icon: GraduationCap },
        { name: "Tuteurs", href: "/tutors", icon: Users },
        { name: "Fichiers", href: "/files", icon: FileText },
        { name: "Validation", href: "/validation", icon: CheckCircle },
        { name: "Paramètres", href: "/settings", icon: Settings },
      ],
      tutor: [
        { name: "Stages", href: "/internships", icon: Briefcase },
        { name: "Étudiants", href: "/students", icon: GraduationCap },
        { name: "Fichiers", href: "/files", icon: FileText },
        { name: "Validation", href: "/validation", icon: CheckCircle },
      ],
      student: [
        { name: "Mon Stage", href: "/internships", icon: Briefcase },
        { name: "Fichiers", href: "/files", icon: FileText },
      ],
    }

    return [...baseItems, ...(roleSpecificItems[user?.role || "student"] || [])]
  }

  const navigation = getNavigationItems()

  return (
    <>
      {/* Mobile sidebar overlay */}
      {open && <div className="fixed inset-0 z-50 lg:hidden bg-black/50" onClick={() => setOpen(false)} />}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 bg-card border-r transform transition-transform duration-200 ease-in-out lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between px-6 border-b">
          <h1 className="text-xl font-bold">Gestion Stages</h1>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  )}
                  onClick={() => setOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </ScrollArea>
      </div>
    </>
  )
}
