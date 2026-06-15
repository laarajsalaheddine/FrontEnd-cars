'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Heart, Users, Fuel, Zap } from 'lucide-react'
import Image from 'next/image'

interface CarCardProps {
  id: string
  name: string
  brand: string
  price: number
  pricePerDay?: boolean
  image: string
  category: string
  rating?: number
  reviews?: number
  features?: string[]
  available?: boolean
  onReserve?: () => void
}

export function CarCard({
  id,
  name,
  brand,
  price,
  pricePerDay,
  image,
  category,
  rating,
  reviews,
  features = [],
  available = true,
  onReserve,
}: CarCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-muted overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
          {category}
        </Badge>
        <button className="absolute top-3 left-3 p-2 bg-white rounded-full hover:bg-gray-100 transition-colors">
          <Heart size={18} className="text-destructive" />
        </button>
      </div>
      <div className="p-4">
        <div className="mb-2">
          <p className="text-sm text-muted-foreground">{brand}</p>
          <h3 className="font-semibold text-lg text-foreground">{name}</h3>
        </div>

        {rating && (
          <div className="flex items-center gap-1 mb-3">
            <span className="text-yellow-500">★</span>
            <span className="text-sm font-medium">{rating.toFixed(1)}</span>
            <span className="text-xs text-muted-foreground">({reviews} avis)</span>
          </div>
        )}

        {features.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
            {features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-1 text-muted-foreground">
                {idx === 0 && <Users size={14} />}
                {idx === 1 && <Fuel size={14} />}
                {idx === 2 && <Zap size={14} />}
                {feature}
              </div>
            ))}
          </div>
        )}

        <div className="flex items-baseline justify-between mb-4">
          <div>
            <span className="text-2xl font-bold text-primary">${price}</span>
            {pricePerDay && <span className="text-xs text-muted-foreground ml-1">/jour</span>}
          </div>
        </div>

        <Button
          className="w-full bg-primary hover:bg-primary/90"
          disabled={!available}
          onClick={onReserve}
        >
          {available ? 'Réserver maintenant' : 'Non disponible'}
        </Button>
      </div>
    </Card>
  )
}
