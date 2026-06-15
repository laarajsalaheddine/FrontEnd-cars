'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Car,
  Package,
  Layers,
  Grid,
  Boxes,
  Bookmark,
  Users,
  ChevronDown,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const menuItems = [
  {
    label: 'Tableau de bord',
    icon: LayoutDashboard,
    href: '/admin',
  },
  {
    label: 'Marques',
    icon: Grid,
    href: '/admin/brands',
  },
  {
    label: 'Modèles',
    icon: Package,
    href: '/admin/models',
  },
  {
    label: 'Catégories',
    icon: Layers,
    href: '/admin/categories',
  },
  {
    label: 'Véhicules',
    icon: Car,
    href: '/admin/vehicles',
  },
  {
    label: 'Accessoires',
    icon: Boxes,
    href: '/admin/accessories',
  },
  {
    label: 'Réservations',
    icon: Bookmark,
    href: '/admin/reservations',
  },
  {
    label: 'Clients',
    icon: Users,
    href: '/admin/clients',
  },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <aside
      className={`bg-sidebar border-r border-sidebar-border transition-all duration-300 h-screen sticky top-0 flex flex-col ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <Link href="/admin" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center text-sidebar-primary-foreground font-bold text-sm">
                CB
              </div>
              <span className="font-bold text-sidebar-foreground">Buddy</span>
            </Link>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 hover:bg-sidebar-accent rounded transition-colors text-sidebar-foreground"
          >
            <ChevronDown size={18} className={`transition-transform ${isCollapsed ? 'rotate-90' : '-rotate-90'}`} />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link key={item.href} href={item.href}>
              <button
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent'
                }`}
                title={item.label}
              >
                <Icon size={20} className="flex-shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        {!isCollapsed && (
          <p className="text-xs text-sidebar-foreground/60 text-center">Car Rental Buddy © 2024</p>
        )}
      </div>
    </aside>
  )
}
