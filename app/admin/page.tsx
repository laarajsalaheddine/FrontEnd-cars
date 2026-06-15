'use client'

import { PageHeader } from '@/components/page-header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Car, Users, Calendar, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export default function AdminDashboard() {
  const stats = [
    {
      label: 'Réservations actives',
      value: '12',
      trend: '+3 cette semaine',
      icon: Calendar,
      color: 'bg-blue-100 text-blue-700',
    },
    {
      label: 'Véhicules',
      value: '24',
      trend: '18 disponibles',
      icon: Car,
      color: 'bg-green-100 text-green-700',
    },
    {
      label: 'Clients',
      value: '156',
      trend: '+12 nouveaux',
      icon: Users,
      color: 'bg-purple-100 text-purple-700',
    },
  ]

  const recentReservations = [
    { id: '#RES-001', client: 'Jean Dupont', vehicle: 'Renault Clio', status: 'Confirmée', date: '15/06/2025' },
    { id: '#RES-002', client: 'Marie Martin', vehicle: 'Dacia Duster', status: 'En attente', date: '20/06/2025' },
    { id: '#RES-003', client: 'Pierre Bernard', vehicle: 'Peugeot 208', status: 'Terminée', date: '10/06/2025' },
  ]

  return (
    <div>
      <PageHeader
        title="Tableau de bord"
        description="Vue d&apos;ensemble de votre agence de location"
        breadcrumbs={[{ label: 'Admin' }]}
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="p-6 bg-white">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-2">{stat.trend}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon size={24} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Alerts */}
      <Card className="p-4 bg-yellow-50 border border-yellow-200 mb-8">
        <div className="flex gap-3 items-start">
          <AlertCircle className="w-5 h-5 text-yellow-700 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-yellow-800">2 réservations en attente</p>
            <p className="text-sm text-yellow-700">Vous avez 2 demandes de réservation à vérifier et confirmer.</p>
          </div>
        </div>
      </Card>

      {/* Quick Links & Recent Reservations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 p-6 bg-white">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-foreground">Réservations récentes</h3>
            <Link href="/admin/reservations-management">
              <Button variant="outline" size="sm">
                Voir toutes
              </Button>
            </Link>
          </div>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Référence</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Véhicule</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentReservations.map((res) => (
                  <TableRow key={res.id}>
                    <TableCell className="font-semibold text-primary">{res.id}</TableCell>
                    <TableCell>{res.client}</TableCell>
                    <TableCell>{res.vehicle}</TableCell>
                    <TableCell>
                      <Badge className={
                        res.status === 'Confirmée' ? 'bg-green-100 text-green-800' :
                        res.status === 'En attente' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }>
                        {res.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{res.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        <Card className="p-6 bg-white">
          <h3 className="text-lg font-bold text-foreground mb-4">Accès rapide</h3>
          <div className="space-y-2">
            <Link href="/admin/catalogue">
              <Button variant="outline" className="w-full justify-start">
                Catalogue
              </Button>
            </Link>
            <Link href="/admin/vehicles">
              <Button variant="outline" className="w-full justify-start">
                Parc automobile
              </Button>
            </Link>
            <Link href="/admin/accessories">
              <Button variant="outline" className="w-full justify-start">
                Accessoires
              </Button>
            </Link>
            <Link href="/admin/clients">
              <Button variant="outline" className="w-full justify-start">
                Clients
              </Button>
            </Link>
            <Link href="/admin/reservations-management">
              <Button className="w-full bg-primary hover:bg-primary/90">
                Gérer réservations
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
