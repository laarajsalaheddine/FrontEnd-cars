'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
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
import { Plus, Search, AlertCircle } from 'lucide-react'

const RESERVATIONS_DATA = [
  {
    id: '1',
    reference: '#RES-2024001',
    clientName: 'Jean Dupont',
    clientEmail: 'jean.dupont@email.com',
    clientPhone: '+212 612 345 678',
    requestedModel: 'Renault Clio',
    assignedVehicle: 'Clio - AB-123-CD',
    departureDate: '15/06/2025',
    returnDate: '18/06/2025',
    departureLocation: 'Casablanca',
    returnLocation: 'Casablanca',
    addOns: ['GPS', 'Siège bébé'],
    totalEstimated: 840,
    status: 'En attente',
    internalNotes: '',
  },
  {
    id: '2',
    reference: '#RES-2024002',
    clientName: 'Marie Martin',
    clientEmail: 'marie.martin@email.com',
    clientPhone: '+212 698 765 432',
    requestedModel: 'Dacia Duster',
    assignedVehicle: 'Duster - AB-456-EF',
    departureDate: '10/06/2025',
    returnDate: '15/06/2025',
    departureLocation: 'Marrakech',
    returnLocation: 'Fès',
    addOns: ['Coffre de toit'],
    totalEstimated: 2350,
    status: 'Confirmée',
    internalNotes: 'Client VIP - priorité service',
  },
  {
    id: '3',
    reference: '#RES-2024003',
    clientName: 'Pierre Bernard',
    clientEmail: 'pierre.bernard@email.com',
    clientPhone: '+212 655 443 322',
    requestedModel: 'Peugeot 208',
    assignedVehicle: '',
    departureDate: '20/06/2025',
    returnDate: '22/06/2025',
    departureLocation: 'Casablanca',
    returnLocation: 'Casablanca',
    addOns: [],
    totalEstimated: 520,
    status: 'En attente',
    internalNotes: '',
  },
  {
    id: '4',
    reference: '#RES-2024004',
    clientName: 'Sophie Laurent',
    clientEmail: 'sophie.laurent@email.com',
    clientPhone: '+212 677 889 900',
    requestedModel: 'BMW X3',
    assignedVehicle: 'X3 - AB-789-GH',
    departureDate: '01/06/2025',
    returnDate: '08/06/2025',
    departureLocation: 'Casablanca',
    returnLocation: 'Casablanca',
    addOns: ['Conducteur additionnel', 'GPS'],
    totalEstimated: 2100,
    status: 'Refusée',
    internalNotes: 'Véhicule non disponible aux dates demandées',
  },
  {
    id: '5',
    reference: '#RES-2024005',
    clientName: 'Thomas Moreau',
    clientEmail: 'thomas.moreau@email.com',
    clientPhone: '+212 611 223 344',
    requestedModel: 'Toyota Corolla',
    assignedVehicle: 'Corolla - AB-012-IJ',
    departureDate: '01/05/2025',
    returnDate: '05/05/2025',
    departureLocation: 'Marrakech',
    returnLocation: 'Marrakech',
    addOns: [],
    totalEstimated: 1300,
    status: 'Terminée',
    internalNotes: 'Véhicule retourné en bon état',
  },
  {
    id: '6',
    reference: '#RES-2024006',
    clientName: 'Céline Blanc',
    clientEmail: 'celine.blanc@email.com',
    clientPhone: '+212 622 233 344',
    requestedModel: 'Renault Clio',
    assignedVehicle: 'Clio - AB-345-KL',
    departureDate: '25/05/2025',
    returnDate: '28/05/2025',
    departureLocation: 'Fès',
    returnLocation: 'Casablanca',
    addOns: ['GPS'],
    totalEstimated: 1200,
    status: 'Annulée',
    internalNotes: 'Annulation client - remboursement effectué',
  },
]

type StatusType = 'Toutes' | 'En attente' | 'Confirmée' | 'Refusée' | 'Annulée' | 'Terminée'

export default function ReservationsManagementPage() {
  const [reservations, setReservations] = useState(RESERVATIONS_DATA)
  const [activeStatus, setActiveStatus] = useState<StatusType>('Toutes')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedReservation, setSelectedReservation] = useState<any>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [confirmDialog, setConfirmDialog] = useState(false)
  const [confirmAction, setConfirmAction] = useState<string>('')

  const statuses: StatusType[] = ['Toutes', 'En attente', 'Confirmée', 'Refusée', 'Annulée', 'Terminée']

  const filteredReservations = reservations.filter(res => {
    const matchesStatus = activeStatus === 'Toutes' || res.status === activeStatus
    const matchesSearch =
      res.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.clientEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.clientPhone.includes(searchQuery) ||
      res.reference.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const handleViewReservation = (reservation: any) => {
    setSelectedReservation(reservation)
    setDrawerOpen(true)
  }

  const handleStatusAction = (action: string) => {
    setConfirmAction(action)
    setConfirmDialog(true)
  }

  const handleConfirmAction = () => {
    if (selectedReservation && confirmAction) {
      setReservations(
        reservations.map(r =>
          r.id === selectedReservation.id
            ? { ...r, status: confirmAction as any }
            : r
        )
      )
      setSelectedReservation(null)
      setDrawerOpen(false)
      setConfirmDialog(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En attente':
        return 'bg-yellow-100 text-yellow-800'
      case 'Confirmée':
        return 'bg-green-100 text-green-800'
      case 'Refusée':
        return 'bg-red-100 text-red-800'
      case 'Annulée':
        return 'bg-gray-100 text-gray-800'
      case 'Terminée':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const pendingCount = reservations.filter(r => r.status === 'En attente').length

  return (
    <div>
      <PageHeader
        title="Gestion des réservations"
        description="Consultez, vérifiez et gérez les demandes de réservation."
        action={
          <Button className="gap-2 bg-accent hover:bg-accent/90">
            <Plus size={18} />
            Nouvelle réservation manuelle
          </Button>
        }
        breadcrumbs={[
          { label: 'Accueil', href: '/admin' },
          { label: 'Réservations' },
        ]}
      />

      {/* Warning Card */}
      <Alert className="mt-6 border-yellow-200 bg-yellow-50">
        <AlertCircle className="h-4 w-4 text-yellow-600" />
        <AlertDescription className="text-yellow-800">
          Vérifiez la disponibilité du véhicule avant confirmation. Assurez-vous que le véhicule affecté est disponible aux dates demandées.
        </AlertDescription>
      </Alert>

      {/* Status Tabs */}
      <div className="mt-6 flex gap-2 flex-wrap">
        {statuses.map((status) => (
          <Button
            key={status}
            variant={activeStatus === status ? 'default' : 'outline'}
            className={activeStatus === status ? 'bg-primary hover:bg-primary/90' : ''}
            onClick={() => setActiveStatus(status)}
          >
            {status}
            {status === 'En attente' && pendingCount > 0 && (
              <Badge className="ml-2 bg-red-500">{pendingCount}</Badge>
            )}
          </Button>
        ))}
      </div>

      {/* Filters */}
      <Card className="mt-6 p-4">
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1 min-w-[250px] flex items-center gap-2 bg-muted rounded-lg px-3">
            <Search size={18} className="text-muted-foreground flex-shrink-0" />
            <Input
              placeholder="Rechercher client, email, téléphone ou référence..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-0 placeholder-muted-foreground"
            />
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card className="mt-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Référence</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Modèle demandé</TableHead>
                <TableHead>Véhicule affecté</TableHead>
                <TableHead>Départ</TableHead>
                <TableHead>Retour</TableHead>
                <TableHead>Options</TableHead>
                <TableHead>Total estimé</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="w-20">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReservations.map((reservation) => (
                <TableRow key={reservation.id}>
                  <TableCell className="font-semibold">{reservation.reference}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{reservation.clientName}</p>
                      <p className="text-xs text-muted-foreground">{reservation.clientEmail}</p>
                    </div>
                  </TableCell>
                  <TableCell>{reservation.requestedModel}</TableCell>
                  <TableCell>
                    {reservation.assignedVehicle ? (
                      <span className="text-sm font-medium">{reservation.assignedVehicle}</span>
                    ) : (
                      <span className="text-xs text-muted-foreground">Non affecté</span>
                    )}
                  </TableCell>
                  <TableCell className="text-sm">{reservation.departureDate}</TableCell>
                  <TableCell className="text-sm">{reservation.returnDate}</TableCell>
                  <TableCell>
                    {reservation.addOns.length > 0 ? (
                      <span className="text-xs font-medium">{reservation.addOns.length} option(s)</span>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="font-semibold">{reservation.totalEstimated} DH</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(reservation.status)}>
                      {reservation.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleViewReservation(reservation)}
                      className="text-primary hover:text-primary/90"
                    >
                      Voir
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Reservation Detail Drawer */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent className="w-full sm:w-[600px] overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Détails de la réservation</SheetTitle>
          </SheetHeader>

          {selectedReservation && (
            <div className="space-y-6 mt-6">
              {/* Reference */}
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Référence</p>
                <p className="font-semibold text-lg">{selectedReservation.reference}</p>
              </div>

              {/* Client Information */}
              <div>
                <h3 className="font-semibold mb-4">Informations du client</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Nom</p>
                    <p className="font-medium">{selectedReservation.clientName}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-medium">{selectedReservation.clientEmail}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Téléphone</p>
                    <p className="font-medium">{selectedReservation.clientPhone}</p>
                  </div>
                </div>
              </div>

              {/* Rental Details */}
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-4">Détails de la location</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Modèle demandé</span>
                    <span className="font-medium">{selectedReservation.requestedModel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lieu de départ</span>
                    <span className="font-medium">{selectedReservation.departureLocation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Lieu de retour</span>
                    <span className="font-medium">{selectedReservation.returnLocation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date de départ</span>
                    <span className="font-medium">{selectedReservation.departureDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date de retour</span>
                    <span className="font-medium">{selectedReservation.returnDate}</span>
                  </div>
                </div>
              </div>

              {/* Vehicle Assignment */}
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-4">Affectation du véhicule</h3>
                <div>
                  <Label htmlFor="vehicle-select" className="text-sm">
                    Véhicule affecté
                  </Label>
                  <select
                    id="vehicle-select"
                    defaultValue={selectedReservation.assignedVehicle}
                    className="w-full px-3 py-2 border border-border rounded-lg mt-2 text-sm"
                  >
                    <option value="">Sélectionner un véhicule</option>
                    <option value="Clio - AB-123-CD">Clio - AB-123-CD</option>
                    <option value="Duster - AB-456-EF">Duster - AB-456-EF</option>
                    <option value="Peugeot 208 - AB-789-GH">Peugeot 208 - AB-789-GH</option>
                    <option value="Corolla - AB-012-IJ">Corolla - AB-012-IJ</option>
                    <option value="X3 - AB-345-KL">X3 - AB-345-KL</option>
                  </select>
                </div>
              </div>

              {/* Add-ons */}
              {selectedReservation.addOns.length > 0 && (
                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-4">Options demandées</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedReservation.addOns.map((addon) => (
                      <Badge key={addon} variant="secondary">
                        {addon}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Summary */}
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-4">Tarification</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Montant estimé</span>
                    <span className="font-bold text-base text-accent">
                      {selectedReservation.totalEstimated} DH
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    *Le montant final sera confirmé à la réservation.
                  </p>
                </div>
              </div>

              {/* Internal Notes */}
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-4">Notes internes</h3>
                <textarea
                  defaultValue={selectedReservation.internalNotes}
                  placeholder="Ajouter des notes..."
                  className="w-full px-3 py-2 border border-border rounded-lg text-sm"
                  rows={3}
                />
              </div>

              {/* Action Buttons */}
              <div className="border-t pt-4 space-y-2">
                {selectedReservation.status === 'En attente' && (
                  <>
                    <Button
                      onClick={() => handleStatusAction('Confirmée')}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      Confirmer la réservation
                    </Button>
                    <Button
                      onClick={() => handleStatusAction('Refusée')}
                      variant="outline"
                      className="w-full border-red-200 text-red-600"
                    >
                      Refuser
                    </Button>
                  </>
                )}

                {selectedReservation.status === 'Confirmée' && (
                  <>
                    <Button
                      onClick={() => handleStatusAction('Terminée')}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      Terminer la réservation
                    </Button>
                    <Button
                      onClick={() => handleStatusAction('Annulée')}
                      variant="outline"
                      className="w-full"
                    >
                      Annuler
                    </Button>
                  </>
                )}

                {selectedReservation.status !== 'Terminée' && selectedReservation.status !== 'Refusée' && selectedReservation.status !== 'Annulée' && selectedReservation.status !== 'Confirmée' && (
                  <Button
                    onClick={() => handleStatusAction('Annulée')}
                    variant="outline"
                    className="w-full"
                  >
                    Annuler la réservation
                  </Button>
                )}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Confirmation Dialog */}
      <AlertDialog open={confirmDialog} onOpenChange={setConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogTitle>Confirmer l'action</AlertDialogTitle>
          <AlertDialogDescription>
            Êtes-vous sûr de vouloir changer le statut de la réservation en "{confirmAction}" ?
          </AlertDialogDescription>
          <AlertDialogAction onClick={handleConfirmAction} className="bg-primary hover:bg-primary/90">
            Confirmer
          </AlertDialogAction>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
