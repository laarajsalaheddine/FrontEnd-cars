'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Plus, Edit2, Trash2, Search } from 'lucide-react'

const VEHICLES = [
  {
    id: '1',
    licensePlate: 'AB-123-CD',
    brand: 'Renault',
    model: 'Clio',
    category: 'Citadine',
    color: 'Rouge',
    mileage: '12,450 km',
    status: 'Disponible',
    available: true,
  },
  {
    id: '2',
    licensePlate: 'AB-456-EF',
    brand: 'Peugeot',
    model: '208',
    category: 'Citadine',
    color: 'Blanc',
    mileage: '24,680 km',
    status: 'Réservé',
    available: false,
  },
  {
    id: '3',
    licensePlate: 'AB-789-GH',
    brand: 'Dacia',
    model: 'Duster',
    category: 'SUV',
    color: 'Gris',
    mileage: '5,320 km',
    status: 'Disponible',
    available: true,
  },
  {
    id: '4',
    licensePlate: 'AB-012-IJ',
    brand: 'Toyota',
    model: 'Corolla',
    category: 'Berline',
    color: 'Noir',
    mileage: '18,900 km',
    status: 'Maintenance',
    available: false,
  },
  {
    id: '5',
    licensePlate: 'AB-345-KL',
    brand: 'BMW',
    model: 'X3',
    category: 'SUV',
    color: 'Bleu',
    mileage: '32,100 km',
    status: 'Disponible',
    available: true,
  },
]

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState(VEHICLES)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null)
  const [formData, setFormData] = useState<any>({})

  const filteredVehicles = vehicles.filter((vehicle) => {
    const matchesSearch =
      vehicle.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.licensePlate.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleOpenDialog = (vehicle?: any) => {
    setFormData(vehicle || {})
    setDialogOpen(true)
  }

  const handleDeleteClick = (vehicle: any) => {
    setSelectedVehicle(vehicle)
    setDeleteConfirm(true)
  }

  const handleConfirmDelete = () => {
    setVehicles(vehicles.filter(v => v.id !== selectedVehicle.id))
    setDeleteConfirm(false)
    setSelectedVehicle(null)
  }

  const handleSave = () => {
    if (formData.id) {
      setVehicles(vehicles.map(v => v.id === formData.id ? formData : v))
    } else {
      setVehicles([...vehicles, { ...formData, id: Date.now().toString() }])
    }
    setDialogOpen(false)
    setFormData({})
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Disponible':
        return 'bg-green-100 text-green-800'
      case 'Réservé':
        return 'bg-blue-100 text-blue-800'
      case 'Maintenance':
        return 'bg-yellow-100 text-yellow-800'
      case 'Indisponible':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div>
      <PageHeader
        title="Gestion du parc automobile"
        description="Gérez votre inventaire de véhicules"
        action={
          <Button onClick={() => handleOpenDialog()} className="gap-2 bg-accent hover:bg-accent/90">
            <Plus size={18} />
            Ajouter un véhicule
          </Button>
        }
        breadcrumbs={[
          { label: 'Accueil', href: '/admin' },
          { label: 'Parc automobile' },
        ]}
      />

      <Card className="mt-6 p-4">
        <div className="flex gap-4 mb-6">
          <div className="flex-1 flex items-center gap-2 bg-muted rounded-lg px-3">
            <Search size={18} className="text-muted-foreground" />
            <Input
              placeholder="Rechercher par marque, modèle ou matricule..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-0 placeholder-muted-foreground"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-muted rounded-lg border-0 text-sm font-medium"
          >
            <option value="all">Tous les statuts</option>
            <option value="Disponible">Disponible</option>
            <option value="Réservé">Réservé</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Indisponible">Indisponible</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Matricule</TableHead>
                <TableHead>Marque</TableHead>
                <TableHead>Modèle</TableHead>
                <TableHead>Catégorie</TableHead>
                <TableHead>Couleur</TableHead>
                <TableHead>Kilométrage</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredVehicles.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell className="font-semibold">{vehicle.licensePlate}</TableCell>
                  <TableCell>{vehicle.brand}</TableCell>
                  <TableCell>{vehicle.model}</TableCell>
                  <TableCell>{vehicle.category}</TableCell>
                  <TableCell>{vehicle.color}</TableCell>
                  <TableCell>{vehicle.mileage}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(vehicle.status)}>
                      {vehicle.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenDialog(vehicle)}
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDeleteClick(vehicle)}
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

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {formData.id ? 'Modifier le véhicule' : 'Ajouter un véhicule'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Matricule</Label>
              <Input
                value={formData.licensePlate || ''}
                onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value })}
                placeholder="AB-123-CD"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Marque</Label>
                <Input
                  value={formData.brand || ''}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                />
              </div>
              <div>
                <Label>Modèle</Label>
                <Input
                  value={formData.model || ''}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Catégorie</Label>
                <Input
                  value={formData.category || ''}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                />
              </div>
              <div>
                <Label>Couleur</Label>
                <Input
                  value={formData.color || ''}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label>Kilométrage</Label>
              <Input
                value={formData.mileage || ''}
                onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
              />
            </div>
            <div>
              <Label>Statut</Label>
              <select
                value={formData.status || ''}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-lg"
              >
                <option value="Disponible">Disponible</option>
                <option value="Réservé">Réservé</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Indisponible">Indisponible</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
              {formData.id ? 'Modifier' : 'Ajouter'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteConfirm} onOpenChange={setDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogTitle>Supprimer le véhicule</AlertDialogTitle>
          <AlertDialogDescription>
            Êtes-vous sûr de vouloir supprimer ce véhicule ? Cette action ne peut pas être annulée.
          </AlertDialogDescription>
          <AlertDialogAction onClick={handleConfirmDelete} className="bg-destructive hover:bg-destructive/90">
            Supprimer
          </AlertDialogAction>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
