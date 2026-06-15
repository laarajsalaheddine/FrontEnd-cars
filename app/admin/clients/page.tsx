'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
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
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Eye, Trash2, Search } from 'lucide-react'

const CLIENTS_DATA = [
  {
    id: '1',
    name: 'Jean Dupont',
    email: 'jean.dupont@email.com',
    phone: '+212 612 345 678',
    reservations: 5,
    lastReservation: '12/05/2025',
    lastStatus: 'Complétée',
    notes: 'Client régulier, bon payeur',
  },
  {
    id: '2',
    name: 'Marie Martin',
    email: 'marie.martin@email.com',
    phone: '+212 698 765 432',
    reservations: 8,
    lastReservation: '08/06/2025',
    lastStatus: 'Complétée',
    notes: 'Cliente fidèle, souvent des réservations longue durée',
  },
  {
    id: '3',
    name: 'Pierre Bernard',
    email: 'pierre.bernard@email.com',
    phone: '+212 655 443 322',
    reservations: 3,
    lastReservation: '01/06/2025',
    lastStatus: 'Confirmée',
    notes: '',
  },
  {
    id: '4',
    name: 'Sophie Laurent',
    email: 'sophie.laurent@email.com',
    phone: '+212 677 889 900',
    reservations: 12,
    lastReservation: '15/06/2025',
    lastStatus: 'En attente',
    notes: 'VIP - priorité client, nombreuses réservations professionnelles',
  },
  {
    id: '5',
    name: 'Thomas Moreau',
    email: 'thomas.moreau@email.com',
    phone: '+212 611 223 344',
    reservations: 2,
    lastReservation: '10/05/2025',
    lastStatus: 'Complétée',
    notes: '',
  },
]

export default function ClientsPage() {
  const [clients, setClients] = useState(CLIENTS_DATA)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedClient, setSelectedClient] = useState<any>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.phone.includes(searchQuery)
  )

  const handleViewClient = (client: any) => {
    setSelectedClient(client)
    setDrawerOpen(true)
  }

  const handleDeleteClick = (client: any) => {
    setSelectedClient(client)
    setDeleteConfirm(true)
  }

  const handleConfirmDelete = () => {
    setClients(clients.filter(c => c.id !== selectedClient.id))
    setDeleteConfirm(false)
    setSelectedClient(null)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Complétée':
        return 'bg-green-100 text-green-800'
      case 'Confirmée':
        return 'bg-blue-100 text-blue-800'
      case 'En attente':
        return 'bg-yellow-100 text-yellow-800'
      case 'Annulée':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div>
      <PageHeader
        title="Gestion des clients"
        description="Consultez et gérez vos clients"
        breadcrumbs={[
          { label: 'Accueil', href: '/admin' },
          { label: 'Clients' },
        ]}
      />

      <Card className="mt-6 p-4">
        <div className="flex items-center gap-2 bg-muted rounded-lg px-3 mb-6">
          <Search size={18} className="text-muted-foreground" />
          <Input
            placeholder="Rechercher par nom, email ou téléphone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-0 placeholder-muted-foreground"
          />
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom complet</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Téléphone</TableHead>
                <TableHead>Nombre de réservations</TableHead>
                <TableHead>Dernière réservation</TableHead>
                <TableHead>Statut dernier dossier</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback>{client.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <p className="font-semibold">{client.name}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{client.email}</TableCell>
                  <TableCell className="text-sm">{client.phone}</TableCell>
                  <TableCell className="font-semibold">{client.reservations}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{client.lastReservation}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(client.lastStatus)}>
                      {client.lastStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewClient(client)}
                      >
                        <Eye size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDeleteClick(client)}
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

      {/* Client Detail Drawer */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent className="w-full sm:w-[500px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Détails du client</SheetTitle>
          </SheetHeader>
          
          {selectedClient && (
            <div className="space-y-6 mt-6">
              {/* Personal Information */}
              <div>
                <h3 className="font-semibold mb-4">Informations personnelles</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Nom complet</p>
                    <p className="font-medium">{selectedClient.name}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-medium">{selectedClient.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Téléphone</p>
                    <p className="font-medium">{selectedClient.phone}</p>
                  </div>
                </div>
              </div>

              {/* Reservation History */}
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-4">Historique des réservations</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total réservations</span>
                    <span className="font-semibold">{selectedClient.reservations}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Dernière réservation</span>
                    <span className="font-medium">{selectedClient.lastReservation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Statut dossier</span>
                    <Badge className={getStatusColor(selectedClient.lastStatus)}>
                      {selectedClient.lastStatus}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Internal Notes */}
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-4">Notes internes</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedClient.notes || 'Aucune note'}
                </p>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteConfirm} onOpenChange={setDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogTitle>Supprimer le client</AlertDialogTitle>
          <AlertDialogDescription>
            Êtes-vous sûr de vouloir supprimer ce client ? Cette action ne peut pas être annulée.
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
