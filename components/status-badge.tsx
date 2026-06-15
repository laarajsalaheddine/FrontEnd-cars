'use client'

import { Badge } from '@/components/ui/badge'

type StatusType = 'confirmed' | 'pending' | 'cancelled' | 'completed' | 'available' | 'rented'

const statusConfig: Record<StatusType, { bg: string; text: string; label: string }> = {
  confirmed: {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    label: 'Confirmée',
  },
  pending: {
    bg: 'bg-yellow-100',
    text: 'text-yellow-800',
    label: 'En attente',
  },
  cancelled: {
    bg: 'bg-red-100',
    text: 'text-red-800',
    label: 'Annulée',
  },
  completed: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    label: 'Terminée',
  },
  available: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    label: 'Disponible',
  },
  rented: {
    bg: 'bg-orange-100',
    text: 'text-orange-800',
    label: 'Louée',
  },
}

interface StatusBadgeProps {
  status: StatusType
  customLabel?: string
}

export function StatusBadge({ status, customLabel }: StatusBadgeProps) {
  const config = statusConfig[status]
  return (
    <Badge variant="outline" className={`${config.bg} ${config.text} border-0`}>
      {customLabel || config.label}
    </Badge>
  )
}
