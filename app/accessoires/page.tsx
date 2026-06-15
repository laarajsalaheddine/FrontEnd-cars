'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Package } from 'lucide-react'
import Link from 'next/link'
import { ACCESSORIES } from '@/lib/mock-data'

export default function AccessoriesPage() {
  const accessoriesGrouped = ACCESSORIES.reduce((acc, acc_item) => {
    if (!acc[acc_item.type]) {
      acc[acc_item.type] = []
    }
    acc[acc_item.type].push(acc_item)
    return acc
  }, {} as Record<string, typeof ACCESSORIES>)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold text-foreground mb-3">Accessoires</h1>
            <p className="text-lg text-muted-foreground">
              Améliorez votre expérience de location avec nos accessoires
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 py-12">
          {Object.entries(accessoriesGrouped).map(([type, items]) => (
            <div key={type} className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6">{type}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {items.map((item) => (
                  <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow bg-white">
                    <div className="p-6 text-center">
                      <div className="flex justify-center mb-4">
                        <Package className="w-12 h-12 text-accent opacity-50" />
                      </div>
                      <h3 className="font-bold text-lg text-foreground mb-2">{item.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{type}</p>
                      
                      {item.available > 0 ? (
                        <>
                          <p className="text-2xl font-bold text-accent mb-2">{item.price} DH</p>
                          <p className="text-xs text-muted-foreground mb-4">par jour</p>
                          <Badge className="bg-green-100 text-green-800 mb-4">
                            {item.available} disponibles
                          </Badge>
                        </>
                      ) : (
                        <Badge className="bg-red-100 text-red-800 mb-4">Indisponible</Badge>
                      )}
                      
                      <Link href="/reservation" className="block">
                        <Button
                          className="w-full bg-primary hover:bg-primary/90"
                          disabled={item.available === 0}
                        >
                          Ajouter à ma réservation
                        </Button>
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
