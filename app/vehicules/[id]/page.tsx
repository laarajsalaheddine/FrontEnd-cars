'use client'

import { useState } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star, ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { VEHICLES } from '@/lib/mock-data'
import { useParams } from 'next/navigation'

export default function VehicleDetailPage() {
  const params = useParams()
  const vehicleId = params.id as string
  const vehicle = VEHICLES.find(v => v.id === vehicleId)
  const [selectedImage, setSelectedImage] = useState(0)

  if (!vehicle) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Card className="p-8 text-center max-w-md">
            <p className="text-lg font-semibold text-foreground mb-4">Véhicule non trouvé</p>
            <Link href="/vehicules">
              <Button className="bg-primary hover:bg-primary/90">
                <ArrowLeft size={18} className="mr-2" />
                Retour aux véhicules
              </Button>
            </Link>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-sm">
          <Link href="/" className="text-primary hover:underline">Accueil</Link>
          <span className="text-muted-foreground">/</span>
          <Link href="/vehicules" className="text-primary hover:underline">Véhicules</Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground font-semibold">{vehicle.brand} {vehicle.model}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Images */}
          <div>
            <Card className="overflow-hidden bg-white mb-4">
              <div className="relative w-full h-96">
                <Image
                  src={vehicle.gallery[selectedImage] || vehicle.image}
                  alt={`${vehicle.brand} ${vehicle.model}`}
                  fill
                  className="object-cover"
                />
              </div>
            </Card>
            {vehicle.gallery && vehicle.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {vehicle.gallery.map((image, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative h-20 cursor-pointer rounded-lg overflow-hidden border-2 ${
                      selectedImage === idx ? 'border-primary' : 'border-transparent'
                    }`}
                  >
                    <Image
                      src={image}
                      alt="Thumbnail"
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="mb-6">
              <h1 className="text-4xl font-bold text-foreground mb-2">
                {vehicle.brand} {vehicle.model}
              </h1>
              <p className="text-muted-foreground mb-4">{vehicle.category}</p>
              
              {vehicle.rating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(vehicle.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-semibold">{vehicle.rating}</span>
                  <span className="text-sm text-muted-foreground">({vehicle.reviews} avis)</span>
                </div>
              )}
            </div>

            <Card className="p-6 bg-accent/10 mb-6">
              <p className="text-3xl font-bold text-accent mb-2">{vehicle.price} DH</p>
              <p className="text-sm text-muted-foreground">par jour</p>
            </Card>

            <p className="text-base text-muted-foreground mb-6">{vehicle.description}</p>

            <div className="space-y-3 mb-8">
              {vehicle.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  {feature}
                </div>
              ))}
            </div>

            <Link href="/reservation">
              <Button className="w-full bg-primary hover:bg-primary/90 text-base h-12 mb-3">
                Réserver ce véhicule
              </Button>
            </Link>
            <Link href="/vehicules">
              <Button variant="outline" className="w-full">
                Retour au catalogue
              </Button>
            </Link>
          </div>
        </div>

        {/* Specifications */}
        {vehicle.specs && (
          <Card className="p-8 bg-white">
            <h2 className="text-2xl font-bold text-foreground mb-6">Caractéristiques</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {Object.entries(vehicle.specs).map(([key, value]) => (
                <div key={key}>
                  <p className="text-sm text-muted-foreground capitalize mb-1">{key}</p>
                  <p className="text-lg font-semibold text-foreground">{value}</p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  )
}
