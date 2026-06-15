'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Fuel, Gauge, Users, Briefcase, Wind, Zap, CheckCircle2, MapPin, AlertCircle } from 'lucide-react'

export default function CarDetailPage() {
  const [mainImage, setMainImage] = useState(0)

  const carData = {
    brand: 'Renault',
    model: 'Clio',
    year: 5,
    category: 'Citadine',
    price: 280,
    fuel: 'Diesel',
    transmission: 'Manuelle',
    seats: 5,
    luggage: 2,
    ac: true,
    mileage: 'Illimité',
    available: true,
    description: 'La Renault Clio 5 est le choix idéal pour une location urbaine. Compacte, économe et agréable à conduire, elle allie confort et praticité pour vos déplacements en ville.',
  }

  const galleryImages = [
    { src: '/car-detail-1.png', alt: 'Vue de face' },
    { src: '/car-detail-2.png', alt: 'Vue latérale' },
    { src: '/car-detail-3.png', alt: 'Vue arrière' },
    { src: '/car-detail-interior.png', alt: 'Intérieur' },
  ]

  const specs = [
    { icon: Fuel, label: 'Carburant', value: carData.fuel },
    { icon: Gauge, label: 'Boîte', value: carData.transmission },
    { icon: Users, label: 'Places', value: carData.seats.toString() },
    { icon: Briefcase, label: 'Bagages', value: carData.luggage.toString() },
    { icon: Wind, label: 'Climatisation', value: carData.ac ? 'Oui' : 'Non' },
    { icon: Zap, label: 'Kilométrage', value: carData.mileage },
  ]

  const conditions = [
    {
      title: 'Permis de conduire',
      description: 'Permis de conduire valide requis (depuis au minimum 1 an)',
    },
    {
      title: 'Caution',
      description: 'Une caution de 1000 DH est demandée à la location (remboursée après restitution)',
    },
    {
      title: 'Âge minimum',
      description: 'Âge minimum du conducteur: 21 ans',
    },
    {
      title: 'Documents nécessaires',
      description: 'Pièce d\'identité valide, permis de conduire, et justificatif de domicile',
    },
    {
      title: 'Politique d\'annulation',
      description: 'Annulation gratuite jusqu\'à 48h avant la date de location',
    },
  ]

  const accessories = [
    { name: 'Siège bébé', price: '50 DH' },
    { name: 'GPS', price: '30 DH' },
    { name: 'Coffre de toit', price: '80 DH' },
    { name: 'Conducteur additionnel', price: '100 DH' },
  ]

  const similarCars = [
    {
      id: 1,
      brand: 'Peugeot',
      model: '208',
      price: 260,
      category: 'Citadine',
      image: '/similar-car-1.png',
      available: true,
    },
    {
      id: 2,
      brand: 'Hyundai',
      model: 'i20',
      price: 240,
      category: 'Citadine',
      image: '/similar-car-2.png',
      available: true,
    },
    {
      id: 3,
      brand: 'Toyota',
      model: 'Yaris',
      price: 275,
      category: 'Citadine',
      image: '/similar-car-3.png',
      available: false,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Breadcrumb */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/" className="text-muted-foreground hover:text-foreground">
                  Accueil
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/catalogue" className="text-muted-foreground hover:text-foreground">
                  Véhicules
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-foreground font-semibold">
                  {carData.brand} {carData.model}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </section>

      <div className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4">
          {/* Main Detail Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Gallery */}
            <div className="lg:col-span-2">
              {/* Main Image */}
              <Card className="overflow-hidden bg-white mb-4">
                <div className="relative w-full h-96">
                  <Image
                    src={galleryImages[mainImage].src}
                    alt={galleryImages[mainImage].alt}
                    fill
                    className="object-cover"
                  />
                </div>
              </Card>

              {/* Thumbnail Gallery */}
              <div className="grid grid-cols-4 gap-4">
                {galleryImages.map((image, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMainImage(idx)}
                    className={`relative w-full h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      mainImage === idx ? 'border-primary' : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Car Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h1 className="text-3xl font-bold text-foreground mb-1">
                      {carData.brand} {carData.model} {carData.year}
                    </h1>
                    <p className="text-muted-foreground">{carData.category}</p>
                  </div>
                  {carData.available && (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      Disponible
                    </Badge>
                  )}
                </div>
              </div>

              {/* Price */}
              <Card className="bg-accent/5 border-accent/20 p-4">
                <p className="text-sm text-muted-foreground mb-1">Prix de location</p>
                <p className="text-3xl font-bold text-accent">
                  {carData.price} DH
                  <span className="text-lg text-muted-foreground font-normal"> / jour</span>
                </p>
              </Card>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {carData.description}
              </p>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6">
                  Réserver ce véhicule
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary/5 font-semibold"
                >
                  Retour au catalogue
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="space-y-2 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 size={18} className="text-green-600" />
                  Assurance tous risques incluse
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 size={18} className="text-green-600" />
                  Assistance 24/7
                </div>
              </div>
            </div>
          </div>

          {/* Key Specs Cards */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Caractéristiques principales</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {specs.map((spec, idx) => {
                const Icon = spec.icon
                return (
                  <Card key={idx} className="p-4 text-center bg-white hover:shadow-lg transition-shadow">
                    <Icon className="text-primary mx-auto mb-2" size={24} />
                    <p className="text-xs text-muted-foreground mb-1">{spec.label}</p>
                    <p className="font-bold text-foreground">{spec.value}</p>
                  </Card>
                )
              })}
            </div>
          </section>

          {/* Tabs Section */}
          <section className="mb-12">
            <Tabs defaultValue="characteristics" className="bg-white rounded-lg">
              <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent p-0">
                <TabsTrigger
                  value="characteristics"
                  className="border-b-2 border-transparent data-[state=active]:border-primary rounded-none"
                >
                  Caractéristiques
                </TabsTrigger>
                <TabsTrigger
                  value="conditions"
                  className="border-b-2 border-transparent data-[state=active]:border-primary rounded-none"
                >
                  Conditions de location
                </TabsTrigger>
                <TabsTrigger
                  value="accessories"
                  className="border-b-2 border-transparent data-[state=active]:border-primary rounded-none"
                >
                  Accessoires disponibles
                </TabsTrigger>
              </TabsList>

              <TabsContent value="characteristics" className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Informations générales</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Marque</span>
                        <span className="font-medium">{carData.brand}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Modèle</span>
                        <span className="font-medium">{carData.model}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Génération</span>
                        <span className="font-medium">{carData.year}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Catégorie</span>
                        <span className="font-medium">{carData.category}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Spécifications moteur</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Carburant</span>
                        <span className="font-medium">{carData.fuel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Transmission</span>
                        <span className="font-medium">{carData.transmission}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Puissance</span>
                        <span className="font-medium">65 kW (88 ch)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Consommation</span>
                        <span className="font-medium">4.5 L/100km</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Confort et équipements</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Places assises</span>
                        <span className="font-medium">{carData.seats}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Portes</span>
                        <span className="font-medium">5</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Climatisation</span>
                        <span className="font-medium">{carData.ac ? 'Oui' : 'Non'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sièges chauffants</span>
                        <span className="font-medium">Non</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Dimensions et capacités</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Coffre</span>
                        <span className="font-medium">{carData.luggage} compartiments</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Réservoir</span>
                        <span className="font-medium">50 litres</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Kilométrage</span>
                        <span className="font-medium">{carData.mileage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Garantie</span>
                        <span className="font-medium">Complète</span>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="conditions" className="p-6 space-y-6">
                {conditions.map((condition, idx) => (
                  <div key={idx} className="border-b border-border pb-6 last:border-0 last:pb-0">
                    <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                      <AlertCircle size={18} className="text-accent" />
                      {condition.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{condition.description}</p>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="accessories" className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {accessories.map((accessory, idx) => (
                    <Card key={idx} className="p-4 flex items-center gap-4 bg-white">
                      <CheckCircle2 className="text-accent flex-shrink-0" size={24} />
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{accessory.name}</h3>
                        <p className="text-accent font-bold text-sm">{accessory.price}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </section>

          {/* Similar Cars Section */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">Voitures similaires</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {similarCars.map((car) => (
                <Card key={car.id} className="overflow-hidden hover:shadow-lg transition-shadow bg-white">
                  <div className="relative w-full h-48">
                    <Image
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      fill
                      className="object-cover"
                    />
                    {!car.available && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="text-white font-semibold">Non disponible</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-foreground">
                          {car.brand} {car.model}
                        </h3>
                        <p className="text-sm text-muted-foreground">{car.category}</p>
                      </div>
                      {car.available && (
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100 text-xs">
                          Disponible
                        </Badge>
                      )}
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-border">
                      <div>
                        <p className="text-2xl font-bold text-accent">{car.price} DH</p>
                        <p className="text-xs text-muted-foreground">par jour</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-primary text-primary hover:bg-primary/5"
                      >
                        Voir
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  )
}
