'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { MapPin, Calendar, Zap, Gauge, Check } from 'lucide-react'
import Image from 'next/image'

const POPULAR_CARS = [
  {
    id: '1',
    brand: 'Peugeot',
    model: '208',
    category: 'Citadine',
    fuel: 'Essence',
    transmission: 'Manuelle',
    price: 250,
    image: '/car-1.png',
    available: true,
  },
  {
    id: '2',
    brand: 'Toyota',
    model: 'Corolla',
    category: 'Berline',
    fuel: 'Diesel',
    transmission: 'Automatique',
    price: 350,
    image: '/car-2.png',
    available: true,
  },
  {
    id: '3',
    brand: 'BMW',
    model: 'X3',
    category: 'SUV',
    fuel: 'Essence',
    transmission: 'Automatique',
    price: 550,
    image: '/car-3.png',
    available: true,
  },
  {
    id: '4',
    brand: 'Renault',
    model: 'Clio',
    category: 'Citadine',
    fuel: 'Essence',
    transmission: 'Manuelle',
    price: 220,
    image: '/car-4.png',
    available: false,
  },
  {
    id: '5',
    brand: 'Mercedes',
    model: 'C-Class',
    category: 'Berline',
    fuel: 'Diesel',
    transmission: 'Automatique',
    price: 450,
    image: '/car-5.png',
    available: true,
  },
  {
    id: '6',
    brand: 'Volkswagen',
    model: 'Tiguan',
    category: 'SUV',
    fuel: 'Diesel',
    transmission: 'Automatique',
    price: 480,
    image: '/car-6.png',
    available: true,
  },
]

const CATEGORIES = [
  { name: 'Citadine', icon: '🚗' },
  { name: 'Berline', icon: '🚙' },
  { name: 'SUV', icon: '🚌' },
  { name: 'Utilitaire', icon: '🚚' },
]

const ACCESSORIES = [
  { name: 'Siège bébé', price: '50 DH' },
  { name: 'GPS', price: '30 DH' },
  { name: 'Coffre de toit', price: '80 DH' },
  { name: 'Conducteur additionnel', price: '100 DH' },
]

const HOW_IT_WORKS = [
  { step: '1', title: 'Choisissez vos dates', description: 'Sélectionnez votre date de départ et de retour' },
  { step: '2', title: 'Sélectionnez votre voiture', description: 'Parcourez notre sélection et trouvez le véhicule parfait' },
  { step: '3', title: 'Envoyez votre demande', description: 'Complétez les informations et finalisez votre réservation' },
]

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-transparent py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Louez votre voiture en quelques clics
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Consultez les véhicules disponibles, choisissez vos dates et envoyez votre demande de réservation simplement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  Voir les voitures
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5 font-semibold">
                  Faire une réservation
                </Button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <Card className="overflow-hidden bg-white p-6 shadow-lg">
                <div className="relative w-full h-64 md:h-80">
                  <Image
                    src="/car-hero.png"
                    alt="Car Rental Buddy - Voiture disponible"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                
                {/* Floating Badges */}
                <div className="absolute top-8 right-8 bg-white rounded-lg shadow-lg p-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Check size={18} className="text-accent flex-shrink-0" />
                    Disponible aujourd&apos;hui
                  </div>
                  <div className="text-accent font-bold text-lg">À partir de 250 DH / jour</div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Search Bar */}
      <section className="bg-white py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <Card className="p-6 bg-white shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-foreground">Date de départ</label>
                <input
                  type="date"
                  className="p-3 bg-muted rounded-lg border border-border text-sm outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-foreground">Date de retour</label>
                <input
                  type="date"
                  className="p-3 bg-muted rounded-lg border border-border text-sm outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-foreground">Lieu de départ</label>
                <select className="p-3 bg-muted rounded-lg border border-border text-sm outline-none focus:ring-2 focus:ring-primary/50">
                  <option>Casablanca</option>
                  <option>Marrakech</option>
                  <option>Fès</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-foreground">Lieu de retour</label>
                <select className="p-3 bg-muted rounded-lg border border-border text-sm outline-none focus:ring-2 focus:ring-primary/50">
                  <option>Casablanca</option>
                  <option>Marrakech</option>
                  <option>Fès</option>
                </select>
              </div>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold w-full">
                Rechercher
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {CATEGORIES.map((category) => (
              <Card key={category.name} className="p-8 text-center hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Cars Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Voitures populaires</h2>
            <p className="text-muted-foreground">Découvrez nos véhicules les plus demandés</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POPULAR_CARS.map((car) => (
              <Card key={car.id} className="overflow-hidden hover:shadow-lg transition-shadow bg-white">
                <div className="relative w-full h-48">
                  <Image
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    fill
                    className="object-cover"
                  />
                  {!car.available && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-semibold">Non disponible</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{car.brand} {car.model}</h3>
                      <p className="text-sm text-muted-foreground">{car.category}</p>
                    </div>
                    {car.available && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-semibold">Disponible</span>
                    )}
                  </div>
                  
                  <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Zap size={16} />
                      {car.fuel}
                    </div>
                    <div className="flex items-center gap-2">
                      <Gauge size={16} />
                      {car.transmission}
                    </div>
                  </div>

                  <div className="border-t border-border pt-4 flex justify-between items-center">
                    <div>
                      <p className="text-2xl font-bold text-accent">{car.price} DH</p>
                      <p className="text-xs text-muted-foreground">par jour</p>
                    </div>
                    <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary/5">
                      Voir détails
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Accessories Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Accessoires disponibles</h2>
            <p className="text-muted-foreground">Complétez votre location avec nos accessoires</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {ACCESSORIES.map((accessory) => (
              <Card key={accessory.name} className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer bg-white">
                <div className="text-4xl mb-3">🎁</div>
                <h3 className="font-semibold text-foreground mb-2">{accessory.name}</h3>
                <p className="text-accent font-bold">{accessory.price}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Comment ça marche</h2>
            <p className="text-muted-foreground">3 étapes simples pour réserver votre voiture</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
