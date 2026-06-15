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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Plus, Edit2, Trash2 } from 'lucide-react'

const MARQUES = [
  { id: '1', name: 'Renault', modelsCount: 5 },
  { id: '2', name: 'Peugeot', modelsCount: 4 },
  { id: '3', name: 'Dacia', modelsCount: 3 },
  { id: '4', name: 'Toyota', modelsCount: 3 },
  { id: '5', name: 'BMW', modelsCount: 2 },
]

const MODELES = [
  { id: '1', brand: 'Renault', name: 'Clio', category: 'Citadine', fuel: 'Diesel', transmission: 'Manuelle', price: 280, available: true },
  { id: '2', brand: 'Renault', name: 'Megane', category: 'Berline', fuel: 'Essence', transmission: 'Automatique', price: 350, available: true },
  { id: '3', brand: 'Peugeot', name: '208', category: 'Citadine', fuel: 'Essence', transmission: 'Manuelle', price: 260, available: true },
  { id: '4', brand: 'Peugeot', name: '3008', category: 'SUV', fuel: 'Diesel', transmission: 'Automatique', price: 450, available: false },
  { id: '5', brand: 'Dacia', name: 'Duster', category: 'SUV', fuel: 'Diesel', transmission: 'Manuelle', price: 380, available: true },
  { id: '6', brand: 'BMW', name: 'X3', category: 'SUV', fuel: 'Diesel', transmission: 'Automatique', price: 650, available: true },
]

const CATEGORIES = [
  { id: '1', name: 'Citadine', count: 3 },
  { id: '2', name: 'Berline', count: 4 },
  { id: '3', name: 'SUV', count: 5 },
  { id: '4', name: 'Monospace', count: 2 },
]

type DialogType = 'add' | 'edit'
type TabType = 'marques' | 'modeles' | 'categories'

export default function CatalogPage() {
  const [selectedTab, setSelectedTab] = useState<TabType>('marques')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogType, setDialogType] = useState<DialogType>('add')
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [marques, setMarques] = useState(MARQUES)
  const [modeles, setModeles] = useState(MODELES)
  const [categories, setCategories] = useState(CATEGORIES)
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
    if (selectedTab === 'marques') {
      setMarques(marques.filter(m => m.id !== selectedItem.id))
    } else if (selectedTab === 'modeles') {
      setModeles(modeles.filter(m => m.id !== selectedItem.id))
    } else if (selectedTab === 'categories') {
      setCategories(categories.filter(c => c.id !== selectedItem.id))
    }
    setDeleteConfirm(false)
    setSelectedItem(null)
  }

  const handleSave = () => {
    if (dialogType === 'add') {
      if (selectedTab === 'marques') {
        setMarques([...marques, { ...formData, id: Date.now().toString() }])
      } else if (selectedTab === 'modeles') {
        setModeles([...modeles, { ...formData, id: Date.now().toString() }])
      } else if (selectedTab === 'categories') {
        setCategories([...categories, { ...formData, id: Date.now().toString() }])
      }
    } else {
      if (selectedTab === 'marques') {
        setMarques(marques.map(m => m.id === formData.id ? formData : m))
      } else if (selectedTab === 'modeles') {
        setModeles(modeles.map(m => m.id === formData.id ? formData : m))
      } else if (selectedTab === 'categories') {
        setCategories(categories.map(c => c.id === formData.id ? formData : c))
      }
    }
    setDialogOpen(false)
    setFormData({})
  }

  return (
    <div>
      <PageHeader
        title="Gestion du catalogue automobile"
        description="Gérez les marques, modèles et catégories de véhicules"
        breadcrumbs={[
          { label: 'Accueil', href: '/admin' },
          { label: 'Catalogue' },
        ]}
      />

      <Card className="mt-6">
        <Tabs value={selectedTab} onValueChange={(v) => setSelectedTab(v as TabType)} className="w-full">
          <div className="border-b border-border p-4 flex justify-between items-center">
            <TabsList className="bg-muted">
              <TabsTrigger value="marques">Marques ({marques.length})</TabsTrigger>
              <TabsTrigger value="modeles">Modèles ({modeles.length})</TabsTrigger>
              <TabsTrigger value="categories">Catégories ({categories.length})</TabsTrigger>
            </TabsList>
            <Button
              onClick={() => handleOpenDialog('add')}
              className="gap-2 bg-accent hover:bg-accent/90"
            >
              <Plus size={18} />
              Ajouter
            </Button>
          </div>

          {/* Marques Tab */}
          <TabsContent value="marques" className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Nombre de modèles</TableHead>
                    <TableHead className="w-24">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {marques.map((marque) => (
                    <TableRow key={marque.id}>
                      <TableCell className="font-semibold">{marque.name}</TableCell>
                      <TableCell>{marque.modelsCount}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleOpenDialog('edit', marque)}
                          >
                            <Edit2 size={16} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={() => handleDeleteClick(marque)}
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
          </TabsContent>

          {/* Modèles Tab */}
          <TabsContent value="modeles" className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Marque</TableHead>
                    <TableHead>Modèle</TableHead>
                    <TableHead>Catégorie</TableHead>
                    <TableHead>Carburant</TableHead>
                    <TableHead>Boîte</TableHead>
                    <TableHead>Prix/jour</TableHead>
                    <TableHead>Disponibilité</TableHead>
                    <TableHead className="w-24">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {modeles.map((modele) => (
                    <TableRow key={modele.id}>
                      <TableCell>{modele.brand}</TableCell>
                      <TableCell className="font-semibold">{modele.name}</TableCell>
                      <TableCell>{modele.category}</TableCell>
                      <TableCell>{modele.fuel}</TableCell>
                      <TableCell>{modele.transmission}</TableCell>
                      <TableCell>{modele.price} DH</TableCell>
                      <TableCell>
                        <Badge variant={modele.available ? 'default' : 'secondary'}>
                          {modele.available ? 'Disponible' : 'Indisponible'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleOpenDialog('edit', modele)}
                          >
                            <Edit2 size={16} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={() => handleDeleteClick(modele)}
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
          </TabsContent>

          {/* Catégories Tab */}
          <TabsContent value="categories" className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Nombre de modèles</TableHead>
                    <TableHead className="w-24">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-semibold">{category.name}</TableCell>
                      <TableCell>{category.count}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleOpenDialog('edit', category)}
                          >
                            <Edit2 size={16} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={() => handleDeleteClick(category)}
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
          </TabsContent>
        </Tabs>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {dialogType === 'add' ? 'Ajouter' : 'Modifier'} {selectedTab === 'marques' ? 'une marque' : selectedTab === 'modeles' ? 'un modèle' : 'une catégorie'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {selectedTab === 'marques' && (
              <div>
                <Label>Nom de la marque</Label>
                <Input
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Renault"
                />
              </div>
            )}
            {selectedTab === 'modeles' && (
              <>
                <div>
                  <Label>Marque</Label>
                  <Input
                    value={formData.brand || ''}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="Ex: Renault"
                  />
                </div>
                <div>
                  <Label>Modèle</Label>
                  <Input
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Clio"
                  />
                </div>
                <div>
                  <Label>Catégorie</Label>
                  <Input
                    value={formData.category || ''}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="Ex: Citadine"
                  />
                </div>
                <div>
                  <Label>Carburant</Label>
                  <Input
                    value={formData.fuel || ''}
                    onChange={(e) => setFormData({ ...formData, fuel: e.target.value })}
                    placeholder="Ex: Diesel"
                  />
                </div>
                <div>
                  <Label>Boîte de vitesse</Label>
                  <Input
                    value={formData.transmission || ''}
                    onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
                    placeholder="Ex: Manuelle"
                  />
                </div>
                <div>
                  <Label>Prix par jour (DH)</Label>
                  <Input
                    type="number"
                    value={formData.price || ''}
                    onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                    placeholder="Ex: 280"
                  />
                </div>
              </>
            )}
            {selectedTab === 'categories' && (
              <div>
                <Label>Nom de la catégorie</Label>
                <Input
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Citadine"
                />
              </div>
            )}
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
          <AlertDialogTitle>Supprimer l&apos;élément</AlertDialogTitle>
          <AlertDialogDescription>
            Êtes-vous sûr de vouloir supprimer cet élément ? Cette action ne peut pas être annulée.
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
