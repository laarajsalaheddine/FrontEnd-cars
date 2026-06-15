'use client'

import { useState, useMemo } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Zap, Gauge, Users, Search } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { VEHICLES } from '@/lib/mock-data'

export default function VehiclesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [priceRange, setPriceRange] = useState([200, 600])
  const [selectedFuel, setSelectedFuel] = useState<string>('')

  const filteredVehicles = useMemo(() => {
    return VEHICLES.filter((vehicle) => {
      const matchesSearch =
        vehicle.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = !selectedCategory || vehicle.category === selectedCategory
      const matchesPrice = vehicle.price >= priceRange[0] && vehicle.price <= priceRange[1]
      const matchesFuel = !selectedFuel || vehicle.fuel === selectedFuel
      return matchesSearch && matchesCategory && matchesPrice && matchesFuel
    })
  }, [searchQuery, selectedCategory, priceRange, selectedFuel])

  const categories = [...new Set(VEHICLES.map(v => v.category))]
  const fuels = [...new Set(VEHICLES.map(v => v.fuel))]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold text-foreground mb-3">Nos véhicules</h1>
            <p className="text-lg text-muted-foreground">
              Trouvez le véhicule parfait pour vos besoins
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-4 bg-white">
                <h3 className="text-lg font-bold text-foreground mb-6">Filtres</h3>

                {/* Search */}
                <div className="mb-6">
                  <Label className="text-sm font-semibold mb-2 block">Recherche</Label>
                  <div className="flex items-center gap-2 bg-muted rounded-lg px-3">
                    <Search size={18} className="text-muted-foreground" />
                    <Input
                      placeholder="Marque ou modèle..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent border-0"
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="mb-6">
                  <Label className="text-sm font-semibold mb-3 block">Catégorie</Label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="all-cat"
                        checked={!selectedCategory}
                        onCheckedChange={() => setSelectedCategory('')}
                      />
                      <Label htmlFor="all-cat" className="text-sm font-normal cursor-pointer">
                        Tous
                      </Label>
                    </div>
                    {categories.map((cat) => (
                      <div key={cat} className="flex items-center gap-2">
                        <Checkbox
                          id={cat}
                          checked={selectedCategory === cat}
                          onCheckedChange={() => setSelectedCategory(selectedCategory === cat ? '' : cat)}
                        />
                        <Label htmlFor={cat} className="text-sm font-normal cursor-pointer">
                          {cat}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <Label className="text-sm font-semibold mb-3 block">Prix par jour</Label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    min={100}
                    max={700}
                    step={10}
                    className="mb-2"
                  />
                  <div className="text-sm text-muted-foreground text-center">
                    {priceRange[0]} DH - {priceRange[1]} DH
                  </div>
                </div>

                {/* Fuel */}
                <div>
                  <Label className="text-sm font-semibold mb-3 block">Carburant</Label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="all-fuel"
                        checked={!selectedFuel}
                        onCheckedChange={() => setSelectedFuel('')}
                      />
                      <Label htmlFor="all-fuel" className="text-sm font-normal cursor-pointer">
                        Tous
                      </Label>
                    </div>
                    {fuels.map((fuel) => (
                      <div key={fuel} className="flex items-center gap-2">
                        <Checkbox
                          id={fuel}
                          checked={selectedFuel === fuel}
                          onCheckedChange={() => setSelectedFuel(selectedFuel === fuel ? '' : fuel)}
                        />
                        <Label htmlFor={fuel} className="text-sm font-normal cursor-pointer">
                          {fuel}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('')
                    setPriceRange([200, 600])
                    setSelectedFuel('')
                  }}
                  className="w-full mt-6"
                >
                  Réinitialiser
                </Button>
              </Card>
            </div>

            {/* Vehicles Grid */}
            <div className="lg:col-span-3">
              {filteredVehicles.length === 0 ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground mb-4">Aucun véhicule ne correspond à vos critères</p>
                  <Button onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('')
                    setPriceRange([200, 600])
                    setSelectedFuel('')
                  }}>
                    Réinitialiser les filtres
                  </Button>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredVehicles.map((vehicle) => (
                    <Link key={vehicle.id} href={`/vehicules/${vehicle.id}`}>
                      <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full cursor-pointer">
                        <div className="relative w-full h-48">
                          <Image
                            src={vehicle.image}
                            alt={`${vehicle.brand} ${vehicle.model}`}
                            fill
                            className="object-cover"
                          />
                          {vehicle.available && (
                            <Badge className="absolute top-3 right-3 bg-green-100 text-green-800">
                              Disponible
                            </Badge>
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-lg text-foreground">
                            {vehicle.brand} {vehicle.model}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3">{vehicle.category}</p>

                          <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Zap size={16} />
                              {vehicle.fuel}
                            </div>
                            <div className="flex items-center gap-2">
                              <Gauge size={16} />
                              {vehicle.transmission}
                            </div>
                            <div className="flex items-center gap-2">
                              <Users size={16} />
                              {vehicle.seats} places
                            </div>
                          </div>

                          <div className="border-t pt-3 flex justify-between items-center">
                            <div>
                              <p className="text-2xl font-bold text-accent">{vehicle.price} DH</p>
                              <p className="text-xs text-muted-foreground">par jour</p>
                            </div>
                            <Button size="sm" className="bg-primary hover:bg-primary/90">
                              Voir détails
                            </Button>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
