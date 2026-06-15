'use client'

import { PageHeader } from '@/components/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

const BRANDS = ['Mercedes-Benz', 'BMW', 'Honda', 'Peugeot', 'Audi', 'Toyota', 'Volkswagen', 'Renault']

export default function BrandsPage() {
  return (
    <div>
      <PageHeader
        title="Gestion des marques"
        description="Gérez les marques de véhicules"
        action={
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Plus size={18} />
            Ajouter une marque
          </Button>
        }
        breadcrumbs={[
          { label: 'Accueil', href: '/admin' },
          { label: 'Marques' },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {BRANDS.map((brand) => (
          <Card key={brand} className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
            <h3 className="font-semibold text-foreground">{brand}</h3>
            <p className="text-xs text-muted-foreground mt-2">12 modèles</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
