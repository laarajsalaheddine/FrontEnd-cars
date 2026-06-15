'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { FilterBar } from '@/components/filter-bar'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/status-badge'
import { ConfirmDialog } from '@/components/confirm-dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Eye, Trash2 } from 'lucide-react'

const RESERVATIONS = [
  {
    id: 'RES001',
    client: 'Jean Dupont',
    vehicle: 'Mercedes Classe A',
    email: 'jean.dupont@email.com',
    phone: '+33 6 12 34 56 78',
    startDate: '15 Jan 2024',
    endDate: '20 Jan 2024',
    amount: '€225',
    status: 'confirmed',
  },
  {
    id: 'RES002',
    client: 'Marie Martin',
    vehicle: 'BMW X5',
    email: 'marie.martin@email.com',
    phone: '+33 6 98 76 54 32',
    startDate: '18 Jan 2024',
    endDate: '22 Jan 2024',
    amount: '€340',
    status: 'confirmed',
  },
  {
    id: 'RES003',
    client: 'Pierre Bernard',
    vehicle: 'Honda Civic',
    email: 'pierre.bernard@email.com',
    phone: '+33 6 55 44 33 22',
    startDate: '20 Jan 2024',
    endDate: '25 Jan 2024',
    amount: '€175',
    status: 'pending',
  },
  {
    id: 'RES004',
    client: 'Sophie Laurent',
    vehicle: 'Peugeot 3008',
    email: 'sophie.laurent@email.com',
    phone: '+33 6 77 88 99 00',
    startDate: '22 Jan 2024',
    endDate: '28 Jan 2024',
    amount: '€330',
    status: 'confirmed',
  },
  {
    id: 'RES005',
    client: 'Thomas Moreau',
    vehicle: 'Audi A4',
    email: 'thomas.moreau@email.com',
    phone: '+33 6 11 22 33 44',
    startDate: '25 Jan 2024',
    endDate: '30 Jan 2024',
    amount: '€275',
    status: 'pending',
  },
  {
    id: 'RES006',
    client: 'Isabelle Durand',
    vehicle: 'Mercedes Classe A',
    email: 'isabelle.durand@email.com',
    phone: '+33 6 99 88 77 66',
    startDate: '10 Jan 2024',
    endDate: '15 Jan 2024',
    amount: '€225',
    status: 'completed',
  },
]

export default function ReservationsPage() {
  const [reservations, setReservations] = useState(RESERVATIONS)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedReservation, setSelectedReservation] = useState<string | null>(null)

  const filteredReservations = reservations.filter((res) => {
    const matchesSearch =
      res.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.vehicle.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || res.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const statuses = ['confirmed', 'pending', 'completed', 'cancelled']

  const handleDelete = () => {
    if (selectedReservation) {
      setReservations(reservations.filter((r) => r.id !== selectedReservation))
      setDeleteDialogOpen(false)
      setSelectedReservation(null)
    }
  }

  return (
    <div>
      <PageHeader
        title="Gestion des réservations"
        description="Consultez et gérez toutes les réservations"
        breadcrumbs={[
          { label: 'Accueil', href: '/admin' },
          { label: 'Réservations' },
        ]}
      />

      <FilterBar
        onSearch={setSearchQuery}
        onStatusChange={setSelectedStatus}
        statuses={statuses}
        showFilters={true}
      />

      <Card className="mt-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Véhicule</TableHead>
                <TableHead>Départ</TableHead>
                <TableHead>Retour</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReservations.map((reservation) => (
                <TableRow key={reservation.id}>
                  <TableCell className="font-medium text-primary">{reservation.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{reservation.client}</p>
                      <p className="text-xs text-muted-foreground">{reservation.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{reservation.vehicle}</TableCell>
                  <TableCell>{reservation.startDate}</TableCell>
                  <TableCell>{reservation.endDate}</TableCell>
                  <TableCell className="font-semibold">{reservation.amount}</TableCell>
                  <TableCell>
                    <StatusBadge
                      status={reservation.status as 'confirmed' | 'pending' | 'completed' | 'cancelled'}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => {
                          setSelectedReservation(reservation.id)
                          setDeleteDialogOpen(true)
                        }}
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

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        title="Supprimer la réservation"
        description="Êtes-vous sûr de vouloir supprimer cette réservation ? Cette action est irréversible."
        confirmLabel="Supprimer"
        cancelLabel="Annuler"
        confirmVariant="destructive"
        onConfirm={handleDelete}
        onCancel={() => {
          setDeleteDialogOpen(false)
          setSelectedReservation(null)
        }}
      />
    </div>
  )
}
