"use client"

import type React from "react"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Heart, Users, FileText, ClipboardList, DollarSign, Package, LogOut, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

interface DashboardLayoutProps {
  children: React.ReactNode
  title: string
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const getNavItems = () => {
    switch (user?.role) {
      case "Supervisor":
        return [
          { href: "/dashboard/supervisor", icon: Home, label: "Inicio" },
          { href: "/dashboard/supervisor/residentes", icon: Users, label: "Residentes" },
          { href: "/dashboard/supervisor/insumos", icon: Package, label: "Insumos" },
          { href: "/dashboard/supervisor/aportadores", icon: DollarSign, label: "Aportadores" },
          { href: "/dashboard/supervisor/informes", icon: FileText, label: "Informes" },
        ]
      case "Personal Medico y Salud":
        return [
          { href: "/dashboard/medico", icon: Home, label: "Inicio" },
          { href: "/dashboard/medico/residentes", icon: Users, label: "Residentes" },
          { href: "/dashboard/medico/anotaciones", icon: ClipboardList, label: "Anotaciones" },
        ]
      case "Personal De Alimentación Colectiva":
        return [
          { href: "/dashboard/alimentacion", icon: Home, label: "Inicio" },
          { href: "/dashboard/alimentacion/residentes", icon: Users, label: "Residentes" },
          { href: "/dashboard/alimentacion/anotaciones", icon: ClipboardList, label: "Anotaciones" },
        ]
      case "Personal de Apoyo":
        return [
          { href: "/dashboard/apoyo", icon: Home, label: "Inicio" },
          { href: "/dashboard/apoyo/residentes", icon: Users, label: "Residentes" },
          { href: "/dashboard/apoyo/anotaciones", icon: ClipboardList, label: "Anotaciones" },
        ]
      case "Aportador":
        return [
          { href: "/dashboard/aportador", icon: Home, label: "Inicio" },
          { href: "/dashboard/aportador/mis-aportes", icon: DollarSign, label: "Mis Aportes" },
          { href: "/dashboard/aportador/mandato", icon: FileText, label: "Mi Mandato" },
        ]
      default:
        return []
    }
  }

  const navItems = getNavItems()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart className="h-7 w-7 text-primary" />
            <div>
              <h1 className="text-lg font-bold text-primary font-serif">Fundación Apoyo</h1>
              <p className="text-xs text-muted-foreground">{user?.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Salir
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 flex gap-6">
        {/* Sidebar */}
        <aside className="w-64 hidden md:block">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
              >
                <item.icon className="h-5 w-5 text-primary" />
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <h2 className="text-2xl font-bold text-foreground mb-6">{title}</h2>
          {children}
        </main>
      </div>
    </div>
  )
}
