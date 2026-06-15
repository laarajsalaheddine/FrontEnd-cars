'use client'

import { PageHeader } from '@/components/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Plus, Edit2, Trash2 } from 'lucide-react'

const MODELS = [
  { id: '1', brand: 'Mercedes-Benz', name: 'Classe A', category: 'Compacte', year: 2023 },
  { id: '2', brand: 'Mercedes-Benz', name: 'Classe C', category: 'Berline', year: 2023 },
  { id: '3', brand: 'Honda', name: 'Civic', category: 'Berline', year: 2023 },
  { id: '4', brand: 'Honda', name: 'CR-V', category: 'SUV', year: 2022 },
  { id: '5', brand: 'BMW', name: 'X5', category: 'SUV', year: 2023 },
  { id: '6', brand: 'Peugeot', name: '3008', category: 'SUV Compact', year: 2023 },
  { id: '7', brand: 'Audi', name: 'A4', category: 'Berline', year: 2022 },
  { id: '8', brand: 'Toyota', name: 'Corolla', category: 'Berline', year: 2023 },
]

export default function ModelsPage() {
  return (
    <div>
      <PageHeader
        title="Gestion des modèles"
        description="Gérez les modèles de véhicules"
        action={
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Plus size={18} />
            Ajouter un modèle
          </Button>
        }
        breadcrumbs={[
          { label: 'Accueil', href: '/admin' },
          { label: 'Modèles' },
        ]}
      />

      <Card className="mt-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Marque</TableHead>
                <TableHead>Modèle</TableHead>
                <TableHead>Catégorie</TableHead>
                <TableHead>Année</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MODELS.map((model) => (
                <TableRow key={model.id}>
                  <TableCell className="font-medium">{model.brand}</TableCell>
                  <TableCell>{model.name}</TableCell>
                  <TableCell>{model.category}</TableCell>
                  <TableCell>{model.year}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
