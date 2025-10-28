"use client"

import type React from "react"

import { useState } from "react"
import Navbar from "./navbar"
import Sidebar from "./sidebar"
import ProtectedRoute from "@/components/auth/protected-route"
import type { UserRole } from "@/types/auth"

interface DashboardLayoutProps {
  children: React.ReactNode
  allowedRoles?: UserRole[]
}

export default function DashboardLayout({ children, allowedRoles }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <ProtectedRoute allowedRoles={allowedRoles}>
      <div className="min-h-screen bg-background">
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
        <div className="lg:pl-72">
          <Navbar onMenuClick={() => setSidebarOpen(true)} />
          <main className="py-6">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
