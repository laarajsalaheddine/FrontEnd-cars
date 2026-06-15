'use client'

import { PageHeader } from '@/components/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Grid } from 'lucide-react'

const CATEGORIES = [
  { name: 'Compacte', count: 12, icon: '🚗' },
  { name: 'Berline', count: 18, icon: '🚙' },
  { name: 'SUV', count: 15, icon: '🚐' },
  { name: 'SUV Compact', count: 9, icon: '🚗' },
  { name: 'Monospace', count: 6, icon: '🚐' },
  { name: 'Break', count: 8, icon: '🚗' },
]

export default function CategoriesPage() {
  return (
    <div>
      <PageHeader
        title="Gestion des catégories"
        description="Gérez les catégories de véhicules"
        action={
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Plus size={18} />
            Ajouter une catégorie
          </Button>
        }
        breadcrumbs={[
          { label: 'Accueil', href: '/admin' },
          { label: 'Catégories' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((category) => (
          <Card
            key={category.name}
            className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{category.icon}</span>
              <Button variant="ghost" size="sm">
                ⋮
              </Button>
            </div>
            <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
            <p className="text-sm text-muted-foreground">{category.count} véhicules</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
