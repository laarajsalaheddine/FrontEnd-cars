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
import { Plus, Edit2, Trash2, Package } from 'lucide-react'

const ACCESSORIES_DATA = [
  { id: '1', name: 'Siège bébé', type: 'Sécurité', price: 50, available: 5, status: 'Disponible' },
  { id: '2', name: 'GPS', type: 'Navigation', price: 30, available: 8, status: 'Disponible' },
  { id: '3', name: 'Coffre de toit', type: 'Transport', price: 80, available: 3, status: 'Faible stock' },
  { id: '4', name: 'Conducteur additionnel', type: 'Service', price: 100, available: 0, status: 'Rupture' },
  { id: '5', name: 'WiFi Hotspot', type: 'Connectivité', price: 20, available: 12, status: 'Disponible' },
]

type DialogType = 'add' | 'edit'

export default function AccessoriesPage() {
  const [accessories, setAccessories] = useState(ACCESSORIES_DATA)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogType, setDialogType] = useState<DialogType>('add')
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [formData, setFormData] = useState<any>({})

  const handleOpenDialog = (type: DialogType, item?: any) => {
    setDialogType(type)
    setFormData(item || {})
    setDialogOpen(true)
  }

  const handleDeleteClick = (item: any) => {
    setSelectedItem(item)
    setDeleteConfirm(true)
  }

  const handleConfirmDelete = () => {
    setAccessories(accessories.filter(a => a.id !== selectedItem.id))
    setDeleteConfirm(false)
    setSelectedItem(null)
  }

  const handleSave = () => {
    if (dialogType === 'add') {
      setAccessories([...accessories, { ...formData, id: Date.now().toString() }])
    } else {
      setAccessories(accessories.map(a => a.id === formData.id ? formData : a))
    }
    setDialogOpen(false)
    setFormData({})
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Disponible':
        return <Badge className="bg-green-100 text-green-800">{status}</Badge>
      case 'Faible stock':
        return <Badge className="bg-yellow-100 text-yellow-800">{status}</Badge>
      case 'Rupture':
        return <Badge className="bg-red-100 text-red-800">{status}</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const totalAccessories = accessories.length
  const totalValue = accessories.reduce((sum, a) => sum + (a.price * a.available), 0)
  const totalAvailable = accessories.reduce((sum, a) => sum + a.available, 0)

  return (
    <div>
      <PageHeader
        title="Gestion des accessoires"
        description="Gérez les accessoires disponibles à la location"
        action={
          <Button onClick={() => handleOpenDialog('add')} className="gap-2 bg-accent hover:bg-accent/90">
            <Plus size={18} />
            Ajouter un accessoire
          </Button>
        }
        breadcrumbs={[
          { label: 'Accueil', href: '/admin' },
          { label: 'Accessoires' },
        ]}
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Accessoires</p>
              <p className="text-2xl font-bold">{totalAccessories}</p>
            </div>
            <Package className="w-10 h-10 text-primary opacity-20" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total disponible</p>
              <p className="text-2xl font-bold">{totalAvailable}</p>
            </div>
            <Package className="w-10 h-10 text-accent opacity-20" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Valeur inventaire</p>
              <p className="text-2xl font-bold">{totalValue} DH</p>
            </div>
            <Package className="w-10 h-10 text-green-600 opacity-20" />
          </div>
        </Card>
      </div>

      {/* Table */}
      <Card className="mt-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Prix / jour</TableHead>
                <TableHead>Quantité disponible</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accessories.map((accessory) => (
                <TableRow key={accessory.id}>
                  <TableCell className="font-semibold">{accessory.name}</TableCell>
                  <TableCell>{accessory.type}</TableCell>
                  <TableCell>{accessory.price} DH</TableCell>
                  <TableCell>{accessory.available}</TableCell>
                  <TableCell>{getStatusBadge(accessory.status)}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenDialog('edit', accessory)}
                      >
                        <Edit2 size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDeleteClick(accessory)}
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
              {dialogType === 'add' ? 'Ajouter un accessoire' : 'Modifier un accessoire'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Nom</Label>
              <Input
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Siège bébé"
              />
            </div>
            <div>
              <Label>Type</Label>
              <Input
                value={formData.type || ''}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                placeholder="Sécurité"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Prix par jour (DH)</Label>
                <Input
                  type="number"
                  value={formData.price || ''}
                  onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                  placeholder="50"
                />
              </div>
              <div>
                <Label>Quantité disponible</Label>
                <Input
                  type="number"
                  value={formData.available || ''}
                  onChange={(e) => setFormData({ ...formData, available: parseInt(e.target.value) })}
                  placeholder="5"
                />
              </div>
            </div>
            <div>
              <Label>Statut</Label>
              <select
                value={formData.status || ''}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-lg"
              >
                <option value="Disponible">Disponible</option>
                <option value="Faible stock">Faible stock</option>
                <option value="Rupture">Rupture</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
              {dialogType === 'add' ? 'Ajouter' : 'Modifier'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteConfirm} onOpenChange={setDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogTitle>Supprimer l&apos;accessoire</AlertDialogTitle>
          <AlertDialogDescription>
            Êtes-vous sûr de vouloir supprimer cet accessoire ? Cette action ne peut pas être annulée.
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
