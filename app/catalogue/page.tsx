'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer'
import { Badge } from '@/components/ui/badge'
import { Users, Fuel, Zap, Filter, X } from 'lucide-react'

const CARS_DATA = [
  {
    id: '1',
    brand: 'Renault',
    model: 'Clio',
    category: 'Citadine',
    fuel: 'Essence',
    transmission: 'Manuelle',
    seats: 5,
    price: 220,
    image: '/car-1.png',
    available: true,
  },
  {
    id: '2',
    brand: 'Peugeot',
    model: '208',
    category: 'Citadine',
    fuel: 'Essence',
    transmission: 'Manuelle',
    seats: 5,
    price: 250,
    image: '/car-2.png',
    available: true,
  },
  {
    id: '3',
    brand: 'Dacia',
    model: 'Sandero',
    category: 'Berline',
    fuel: 'Essence',
    transmission: 'Manuelle',
    seats: 5,
    price: 280,
    image: '/car-3.png',
    available: true,
  },
  {
    id: '4',
    brand: 'Hyundai',
    model: 'i20',
    category: 'Citadine',
    fuel: 'Essence',
    transmission: 'Automatique',
    seats: 5,
    price: 300,
    image: '/car-4.png',
    available: false,
  },
  {
    id: '5',
    brand: 'Toyota',
    model: 'Corolla',
    category: 'Berline',
    fuel: 'Diesel',
    transmission: 'Automatique',
    seats: 5,
    price: 350,
    image: '/car-5.png',
    available: true,
  },
  {
    id: '6',
    brand: 'BMW',
    model: 'X3',
    category: 'SUV',
    fuel: 'Diesel',
    transmission: 'Automatique',
    seats: 5,
    price: 550,
    image: '/car-1.png',
    available: true,
  },
  {
    id: '7',
    brand: 'Renault',
    model: 'Scenic',
    category: 'Berline',
    fuel: 'Essence',
    transmission: 'Automatique',
    seats: 7,
    price: 400,
    image: '/car-2.png',
    available: true,
  },
  {
    id: '8',
    brand: 'Peugeot',
    model: '3008',
    category: 'SUV',
    fuel: 'Diesel',
    transmission: 'Automatique',
    seats: 5,
    price: 480,
    image: '/car-3.png',
    available: true,
  },
  {
    id: '9',
    brand: 'Hyundai',
    model: 'Tucson',
    category: 'SUV',
    fuel: 'Hybride',
    transmission: 'Automatique',
    seats: 5,
    price: 420,
    image: '/car-4.png',
    available: false,
  },
  {
    id: '10',
    brand: 'Toyota',
    model: 'Land Cruiser',
    category: 'SUV',
    fuel: 'Diesel',
    transmission: 'Automatique',
    seats: 7,
    price: 750,
    image: '/car-5.png',
    available: true,
  },
  {
    id: '11',
    brand: 'Peugeot',
    model: 'Partner',
    category: 'Utilitaire',
    fuel: 'Diesel',
    transmission: 'Manuelle',
    seats: 3,
    price: 300,
    image: '/car-1.png',
    available: true,
  },
  {
    id: '12',
    brand: 'Renault',
    model: 'Master',
    category: 'Utilitaire',
    fuel: 'Diesel',
    transmission: 'Manuelle',
    seats: 3,
    price: 450,
    image: '/car-2.png',
    available: true,
  },
]

const CATEGORIES = ['Citadine', 'Berline', 'SUV', 'Utilitaire']
const BRANDS = ['Renault', 'Peugeot', 'Dacia', 'Hyundai', 'Toyota', 'BMW']
const FUELS = ['Essence', 'Diesel', 'Hybride', 'Électrique']
const TRANSMISSIONS = ['Manuelle', 'Automatique']

interface FilterState {
  search: string
  category: string
  brand: string
  fuel: string
  transmission: string
  priceMin: number
  priceMax: number
  availableOnly: boolean
}

export default function CataloguePage() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: '',
    brand: '',
    fuel: '',
    transmission: '',
    priceMin: 0,
    priceMax: 1000,
    availableOnly: false,
  })

  const filteredCars = useMemo(() => {
    return CARS_DATA.filter((car) => {
      const searchMatch =
        car.brand.toLowerCase().includes(filters.search.toLowerCase()) ||
        car.model.toLowerCase().includes(filters.search.toLowerCase())
      const categoryMatch = !filters.category || car.category === filters.category
      const brandMatch = !filters.brand || car.brand === filters.brand
      const fuelMatch = !filters.fuel || car.fuel === filters.fuel
      const transmissionMatch = !filters.transmission || car.transmission === filters.transmission
      const priceMatch = car.price >= filters.priceMin && car.price <= filters.priceMax
      const availabilityMatch = !filters.availableOnly || car.available

      return searchMatch && categoryMatch && brandMatch && fuelMatch && transmissionMatch && priceMatch && availabilityMatch
    })
  }, [filters])

  const handleReset = () => {
    setFilters({
      search: '',
      category: '',
      brand: '',
      fuel: '',
      transmission: '',
      priceMin: 0,
      priceMax: 1000,
      availableOnly: false,
    })
  }

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="text-sm font-semibold text-foreground mb-2 block">Rechercher par marque ou modèle</label>
        <Input
          placeholder="Ex: Toyota, Corolla"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="bg-muted border-border"
        />
      </div>

      {/* Category */}
      <div>
        <label className="text-sm font-semibold text-foreground mb-2 block">Catégorie</label>
        <Select value={filters.category || 'all'} onValueChange={(value) => setFilters({ ...filters, category: value === 'all' ? '' : value })}>
          <SelectTrigger className="bg-muted border-border">
            <SelectValue placeholder="Tous" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            {CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Brand */}
      <div>
        <label className="text-sm font-semibold text-foreground mb-2 block">Marque</label>
        <Select value={filters.brand || 'all'} onValueChange={(value) => setFilters({ ...filters, brand: value === 'all' ? '' : value })}>
          <SelectTrigger className="bg-muted border-border">
            <SelectValue placeholder="Tous" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            {BRANDS.map((brand) => (
              <SelectItem key={brand} value={brand}>
                {brand}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Fuel */}
      <div>
        <label className="text-sm font-semibold text-foreground mb-2 block">Carburant</label>
        <Select value={filters.fuel || 'all'} onValueChange={(value) => setFilters({ ...filters, fuel: value === 'all' ? '' : value })}>
          <SelectTrigger className="bg-muted border-border">
            <SelectValue placeholder="Tous" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            {FUELS.map((fuel) => (
              <SelectItem key={fuel} value={fuel}>
                {fuel}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Transmission */}
      <div>
        <label className="text-sm font-semibold text-foreground mb-2 block">Transmission</label>
        <Select value={filters.transmission || 'all'} onValueChange={(value) => setFilters({ ...filters, transmission: value === 'all' ? '' : value })}>
          <SelectTrigger className="bg-muted border-border">
            <SelectValue placeholder="Tous" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            {TRANSMISSIONS.map((trans) => (
              <SelectItem key={trans} value={trans}>
                {trans}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div>
        <label className="text-sm font-semibold text-foreground mb-4 block">
          Prix par jour: {filters.priceMin} - {filters.priceMax} DH
        </label>
        <Slider
          min={0}
          max={1000}
          step={10}
          value={[filters.priceMin, filters.priceMax]}
          onValueChange={(value) => setFilters({ ...filters, priceMin: value[0], priceMax: value[1] })}
          className="w-full"
        />
        <div className="flex gap-2 mt-4">
          <Input
            type="number"
            placeholder="Min"
            value={filters.priceMin}
            onChange={(e) => setFilters({ ...filters, priceMin: Math.max(0, parseInt(e.target.value) || 0) })}
            className="bg-muted border-border flex-1"
          />
          <Input
            type="number"
            placeholder="Max"
            value={filters.priceMax}
            onChange={(e) => setFilters({ ...filters, priceMax: Math.min(1000, parseInt(e.target.value) || 1000) })}
            className="bg-muted border-border flex-1"
          />
        </div>
      </div>

      {/* Availability */}
      <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
        <Checkbox
          id="available"
          checked={filters.availableOnly}
          onCheckedChange={(checked) => setFilters({ ...filters, availableOnly: checked as boolean })}
        />
        <label htmlFor="available" className="text-sm font-medium text-foreground cursor-pointer">
          Disponible uniquement
        </label>
      </div>

      {/* Reset Button */}
      <Button onClick={handleReset} variant="outline" className="w-full border-primary text-primary hover:bg-primary/5">
        Réinitialiser les filtres
      </Button>
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Page Header */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">Catalogue des voitures</h1>
          <p className="text-lg text-muted-foreground">Trouvez le véhicule adapté à votre besoin.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="flex-1 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Desktop Sidebar Filters */}
            <div className="hidden lg:block">
              <Card className="p-6 sticky top-24 bg-white">
                <h2 className="text-lg font-semibold text-foreground mb-6">Filtres</h2>
                <FilterContent />
              </Card>
            </div>

            {/* Results */}
            <div className="lg:col-span-3">
              {/* Mobile Filter Button */}
              <div className="lg:hidden mb-6">
                <Drawer>
                  <DrawerTrigger asChild>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold flex items-center gap-2">
                      <Filter size={18} />
                      Filtrer
                    </Button>
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle>Filtres</DrawerTitle>
                    </DrawerHeader>
                    <div className="p-6 pb-8 overflow-y-auto max-h-[80vh]">
                      <FilterContent />
                    </div>
                  </DrawerContent>
                </Drawer>
              </div>

              {/* Results Count */}
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {filteredCars.length} véhicule{filteredCars.length !== 1 ? 's' : ''} trouvé{filteredCars.length !== 1 ? 's' : ''}
                </p>
              </div>

              {/* Cars Grid */}
              {filteredCars.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCars.map((car) => (
                    <Card key={car.id} className="overflow-hidden hover:shadow-lg transition-shadow bg-white">
                      {/* Image */}
                      <div className="relative w-full h-48 bg-muted flex items-center justify-center">
                        <Image
                          src={car.image}
                          alt={`${car.brand} ${car.model}`}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-4 right-4">
                          <Badge className={car.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                            {car.available ? 'Disponible' : 'Indisponible'}
                          </Badge>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4 space-y-3">
                        <div>
                          <h3 className="text-lg font-bold text-foreground">{car.brand}</h3>
                          <p className="text-sm text-muted-foreground">{car.model}</p>
                        </div>

                        {/* Info Grid */}
                        <div className="grid grid-cols-2 gap-3 py-2 border-y border-border">
                          <div className="text-xs">
                            <p className="text-muted-foreground">Catégorie</p>
                            <p className="font-semibold text-foreground">{car.category}</p>
                          </div>
                          <div className="text-xs">
                            <p className="text-muted-foreground">Carburant</p>
                            <p className="font-semibold text-foreground flex items-center gap-1">
                              <Zap size={14} className="text-accent" />
                              {car.fuel}
                            </p>
                          </div>
                          <div className="text-xs">
                            <p className="text-muted-foreground">Transmission</p>
                            <p className="font-semibold text-foreground">{car.transmission}</p>
                          </div>
                          <div className="text-xs">
                            <p className="text-muted-foreground">Places</p>
                            <p className="font-semibold text-foreground flex items-center gap-1">
                              <Users size={14} className="text-accent" />
                              {car.seats}
                            </p>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="flex justify-between items-center pt-2">
                          <div>
                            <p className="text-2xl font-bold text-accent">{car.price} DH</p>
                            <p className="text-xs text-muted-foreground">par jour</p>
                          </div>
                        </div>

                        {/* Buttons */}
                        <div className="grid grid-cols-2 gap-2 pt-2">
                          <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary/5">
                            Voir détails
                          </Button>
                          <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground" disabled={!car.available}>
                            Réserver
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="p-16 text-center bg-white">
                  <p className="text-lg text-muted-foreground">Aucun véhicule ne correspond à votre recherche.</p>
                  <Button onClick={handleReset} variant="outline" size="lg" className="mt-6 border-primary text-primary hover:bg-primary/5">
                    Réinitialiser les filtres
                  </Button>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
