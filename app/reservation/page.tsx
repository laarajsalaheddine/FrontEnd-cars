'use client'

import { useState } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle2, AlertCircle, Plus, Minus } from 'lucide-react'
import Image from 'next/image'

type ReservationStep = 1 | 2 | 3 | 'success'

interface FormData {
  // Step 1
  departLocation: string
  returnLocation: string
  departDate: string
  departTime: string
  returnDate: string
  returnTime: string
  availabilityChecked: boolean
  isAvailable: boolean | null

  // Step 2
  selectedVehicle: string | null
  addOns: {
    childSeat: boolean
    gps: boolean
    roofRack: boolean
    additionalDriver: boolean
  }

  // Step 3
  fullName: string
  email: string
  phone: string
  drivingLicense: string
  message: string
  paymentMethod: string
  agreeContact: boolean
}

const VEHICLES = [
  {
    id: 'clio',
    brand: 'Renault',
    model: 'Clio',
    category: 'Citadine',
    price: 280,
    image: '/clio-wizard.png',
    available: true,
  },
  {
    id: 'duster',
    brand: 'Dacia',
    model: 'Duster',
    category: 'SUV',
    price: 450,
    image: '/duster-wizard.png',
    available: true,
  },
  {
    id: 'peugeot',
    brand: 'Peugeot',
    model: '208',
    category: 'Citadine',
    price: 260,
    image: '/peugeot208-wizard.png',
    available: true,
  },
]

const ADD_ONS = [
  { id: 'childSeat', label: 'Siège bébé', price: 50 },
  { id: 'gps', label: 'GPS', price: 30 },
  { id: 'roofRack', label: 'Coffre de toit', price: 80 },
  { id: 'additionalDriver', label: 'Conducteur additionnel', price: 100 },
]

export default function ReservationPage() {
  const [step, setStep] = useState<ReservationStep>(1)
  const [formData, setFormData] = useState<FormData>({
    departLocation: '',
    returnLocation: '',
    departDate: '',
    departTime: '10:00',
    returnDate: '',
    returnTime: '18:00',
    availabilityChecked: false,
    isAvailable: null,
    selectedVehicle: null,
    addOns: {
      childSeat: false,
      gps: false,
      roofRack: false,
      additionalDriver: false,
    },
    fullName: '',
    email: '',
    phone: '',
    drivingLicense: '',
    message: '',
    paymentMethod: 'agency',
    agreeContact: false,
  })

  const handleCheckAvailability = () => {
    if (formData.departLocation && formData.returnLocation && formData.departDate && formData.returnDate) {
      // Simulate availability check - always returns true for demo
      setFormData({ ...formData, availabilityChecked: true, isAvailable: true })
    }
  }

  const handleNextStep = () => {
    if (step === 1 && formData.isAvailable) {
      setStep(2)
    } else if (step === 2 && formData.selectedVehicle) {
      setStep(3)
    } else if (step === 3 && formData.fullName && formData.email && formData.phone && formData.agreeContact) {
      setStep('success')
    }
  }

  const calculatePrice = () => {
    if (!formData.selectedVehicle || !formData.departDate || !formData.returnDate) return 0

    const vehicle = VEHICLES.find((v) => v.id === formData.selectedVehicle)
    if (!vehicle) return 0

    const departDate = new Date(formData.departDate)
    const returnDate = new Date(formData.returnDate)
    const days = Math.ceil((returnDate.getTime() - departDate.getTime()) / (1000 * 60 * 60 * 24)) || 1

    let total = vehicle.price * days

    // Add-ons (assuming per day)
    let addOnsTotal = 0
    if (formData.addOns.childSeat) addOnsTotal += 50 * days
    if (formData.addOns.gps) addOnsTotal += 30 * days
    if (formData.addOns.roofRack) addOnsTotal += 80 * days
    if (formData.addOns.additionalDriver) addOnsTotal += 100 * days

    return { vehicleTotal: total, addOnsTotal, total: total + addOnsTotal }
  }

  const calculateDays = () => {
    if (!formData.departDate || !formData.returnDate) return 0
    const departDate = new Date(formData.departDate)
    const returnDate = new Date(formData.returnDate)
    return Math.ceil((returnDate.getTime() - departDate.getTime()) / (1000 * 60 * 60 * 24)) || 1
  }

  const price = calculatePrice()
  const days = calculateDays()

  // Step 1: Route and Dates
  if (step === 1) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 py-12">
          <div className="max-w-2xl mx-auto px-4">
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">Demande de réservation</h1>
              <p className="text-muted-foreground">Étape 1 sur 3 : Itinéraire et dates</p>
            </div>

            {/* Stepper */}
            <div className="flex gap-2 md:gap-4 mb-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      s <= (step as number)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && <div className={`flex-1 h-1 mx-2 ${s < (step as number) ? 'bg-primary' : 'bg-muted'}`} />}
                </div>
              ))}
            </div>

            <Card className="p-8">
              <div className="space-y-6">
                {/* Location Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="depart-location">Lieu de départ</Label>
                    <select
                      id="depart-location"
                      className="w-full p-3 mt-2 bg-muted border border-border rounded-lg outline-none focus:ring-2 focus:ring-primary/50"
                      value={formData.departLocation}
                      onChange={(e) => setFormData({ ...formData, departLocation: e.target.value })}
                    >
                      <option value="">Sélectionnez une ville</option>
                      <option value="casablanca">Casablanca</option>
                      <option value="marrakech">Marrakech</option>
                      <option value="fes">Fès</option>
                      <option value="tangier">Tanger</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="return-location">Lieu de retour</Label>
                    <select
                      id="return-location"
                      className="w-full p-3 mt-2 bg-muted border border-border rounded-lg outline-none focus:ring-2 focus:ring-primary/50"
                      value={formData.returnLocation}
                      onChange={(e) => setFormData({ ...formData, returnLocation: e.target.value })}
                    >
                      <option value="">Sélectionnez une ville</option>
                      <option value="casablanca">Casablanca</option>
                      <option value="marrakech">Marrakech</option>
                      <option value="fes">Fès</option>
                      <option value="tangier">Tanger</option>
                    </select>
                  </div>
                </div>

                {/* Date and Time Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="depart-date">Date de départ</Label>
                    <Input
                      id="depart-date"
                      type="date"
                      className="mt-2"
                      value={formData.departDate}
                      onChange={(e) => setFormData({ ...formData, departDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="depart-time">Heure de départ</Label>
                    <Input
                      id="depart-time"
                      type="time"
                      className="mt-2"
                      value={formData.departTime}
                      onChange={(e) => setFormData({ ...formData, departTime: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="return-date">Date de retour</Label>
                    <Input
                      id="return-date"
                      type="date"
                      className="mt-2"
                      value={formData.returnDate}
                      onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="return-time">Heure de retour</Label>
                    <Input
                      id="return-time"
                      type="time"
                      className="mt-2"
                      value={formData.returnTime}
                      onChange={(e) => setFormData({ ...formData, returnTime: e.target.value })}
                    />
                  </div>
                </div>

                {/* Check Availability Button */}
                <Button
                  onClick={handleCheckAvailability}
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-6"
                >
                  Vérifier les disponibilités
                </Button>

                {/* Availability Result */}
                {formData.availabilityChecked && (
                  <Alert className={formData.isAvailable ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}>
                    <AlertCircle className={formData.isAvailable ? 'text-green-600' : 'text-red-600'} />
                    <AlertDescription className={formData.isAvailable ? 'text-green-800' : 'text-red-800'}>
                      {formData.isAvailable
                        ? 'Des véhicules sont disponibles pour cette période.'
                        : 'Veuillez choisir une autre période.'}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Next Button */}
                {formData.isAvailable && (
                  <Button
                    onClick={() => setStep(2)}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6"
                  >
                    Continuer vers la sélection du véhicule
                  </Button>
                )}
              </div>
            </Card>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  // Step 2: Vehicle and Options
  if (step === 2) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 py-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">Demande de réservation</h1>
              <p className="text-muted-foreground">Étape 2 sur 3 : Véhicule et options</p>
            </div>

            {/* Stepper */}
            <div className="flex gap-2 md:gap-4 mb-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      s <= (step as number)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && <div className={`flex-1 h-1 mx-2 ${s < (step as number) ? 'bg-primary' : 'bg-muted'}`} />}
                </div>
              ))}
            </div>

            {/* Selected Dates Summary */}
            <Card className="p-4 mb-8 bg-accent/5 border-accent/20">
              <p className="text-sm text-foreground">
                <span className="font-semibold">{formData.departLocation}</span> →{' '}
                <span className="font-semibold">{formData.returnLocation}</span> • {days} jours
              </p>
              <p className="text-sm text-muted-foreground">
                {new Date(formData.departDate).toLocaleDateString('fr-FR')} à {formData.departTime} → {new Date(formData.returnDate).toLocaleDateString('fr-FR')} à {formData.returnTime}
              </p>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Vehicle Selection */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-foreground mb-6">Sélectionner un véhicule</h2>
                <div className="space-y-4">
                  {VEHICLES.map((vehicle) => (
                    <Card
                      key={vehicle.id}
                      className={`p-6 cursor-pointer transition-all ${
                        formData.selectedVehicle === vehicle.id
                          ? 'ring-2 ring-accent bg-accent/5'
                          : 'hover:shadow-lg'
                      }`}
                      onClick={() => setFormData({ ...formData, selectedVehicle: vehicle.id })}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
                        <div className="relative w-full h-32 sm:h-24">
                          <Image
                            src={vehicle.image}
                            alt={`${vehicle.brand} ${vehicle.model}`}
                            fill
                            className="object-cover rounded-lg"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <h3 className="text-lg font-bold text-foreground">
                            {vehicle.brand} {vehicle.model}
                          </h3>
                          <p className="text-sm text-muted-foreground">{vehicle.category}</p>
                          {vehicle.available && (
                            <span className="inline-block mt-2 text-xs font-semibold text-green-700 bg-green-100 px-3 py-1 rounded">
                              Disponible
                            </span>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-accent">{vehicle.price}</p>
                          <p className="text-sm text-muted-foreground">DH / jour</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Add-ons */}
                <h2 className="text-2xl font-bold text-foreground mt-12 mb-6">Options supplémentaires</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ADD_ONS.map((addon) => (
                    <Card
                      key={addon.id}
                      className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
                      onClick={() => {
                        const key = addon.id as keyof typeof formData.addOns
                        setFormData({
                          ...formData,
                          addOns: { ...formData.addOns, [key]: !formData.addOns[key] },
                        })
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                              formData.addOns[addon.id as keyof typeof formData.addOns]
                                ? 'bg-accent border-accent'
                                : 'border-border'
                            }`}
                          >
                            {formData.addOns[addon.id as keyof typeof formData.addOns] && (
                              <Plus size={16} className="text-white" />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{addon.label}</p>
                            <p className="text-sm text-muted-foreground">{addon.price} DH / jour</p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Price Summary */}
              <div className="lg:col-span-1">
                <Card className="p-6 sticky top-20 bg-muted/30">
                  <h3 className="text-xl font-bold text-foreground mb-6">Résumé du prix</h3>
                  <div className="space-y-4">
                    {formData.selectedVehicle && (
                      <>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Véhicule ({days} j.)</span>
                          <span className="font-semibold text-foreground">{price.vehicleTotal} DH</span>
                        </div>
                        {price.addOnsTotal > 0 && (
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Options</span>
                            <span className="font-semibold text-foreground">{price.addOnsTotal} DH</span>
                          </div>
                        )}
                        <div className="border-t border-border pt-4 flex justify-between">
                          <span className="font-bold text-foreground">Total estimé</span>
                          <span className="text-2xl font-bold text-accent">{price.total} DH</span>
                        </div>
                        <p className="text-xs text-muted-foreground italic pt-4">
                          Le montant final sera confirmé par l&apos;agence.
                        </p>
                      </>
                    )}
                  </div>
                </Card>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-12 justify-center">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5 font-semibold px-8 py-6"
              >
                Retour
              </Button>
              <Button
                onClick={() => formData.selectedVehicle && setStep(3)}
                disabled={!formData.selectedVehicle}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 disabled:opacity-50"
              >
                Continuer vers les informations
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  // Step 3: Personal Information
  if (step === 3) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 py-12">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">Demande de réservation</h1>
              <p className="text-muted-foreground">Étape 3 sur 3 : Informations personnelles</p>
            </div>

            {/* Stepper */}
            <div className="flex gap-2 md:gap-4 mb-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      s <= (step as number)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && <div className={`flex-1 h-1 mx-2 ${s < (step as number) ? 'bg-primary' : 'bg-muted'}`} />}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form */}
              <div className="lg:col-span-2">
                <Card className="p-8 space-y-6">
                  {/* Personal Information */}
                  <div>
                    <h2 className="text-lg font-bold text-foreground mb-4">Informations personnelles</h2>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="full-name">Nom complet</Label>
                        <Input
                          id="full-name"
                          className="mt-2"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="Jean Dupont"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            className="mt-2"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="jean@example.com"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Téléphone</Label>
                          <Input
                            id="phone"
                            type="tel"
                            className="mt-2"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+212 612345678"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="license">Numéro de permis</Label>
                        <Input
                          id="license"
                          className="mt-2"
                          value={formData.drivingLicense}
                          onChange={(e) => setFormData({ ...formData, drivingLicense: e.target.value })}
                          placeholder="AB123456"
                        />
                      </div>
                      <div>
                        <Label htmlFor="message">Message / Remarque</Label>
                        <textarea
                          id="message"
                          className="w-full mt-2 p-3 bg-muted border border-border rounded-lg outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Des informations supplémentaires..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h2 className="text-lg font-bold text-foreground mb-4">Méthode de paiement préférée</h2>
                    <RadioGroup
                      value={formData.paymentMethod}
                      onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
                      className="space-y-3"
                    >
                      {[
                        { value: 'agency', label: 'Paiement à l\'agence' },
                        { value: 'transfer', label: 'Virement bancaire' },
                        { value: 'delivery', label: 'Paiement à la livraison' },
                      ].map((option) => (
                        <div key={option.value} className="flex items-center space-x-2 p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer">
                          <RadioGroupItem value={option.value} id={option.value} />
                          <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                            {option.label}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  {/* Acceptance Checkbox */}
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="accept"
                        checked={formData.agreeContact}
                        onChange={(e) => setFormData({ ...formData, agreeContact: e.target.checked })}
                        className="mt-1 w-5 h-5 accent-accent"
                      />
                      <Label htmlFor="accept" className="flex-1 cursor-pointer text-sm">
                        J&apos;accepte d&apos;être contacté par l&apos;agence pour confirmer ma réservation.
                      </Label>
                    </div>
                  </div>
                </Card>

                {/* Navigation Buttons */}
                <div className="flex gap-4 mt-8 justify-center">
                  <Button
                    onClick={() => setStep(2)}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary/5 font-semibold px-8 py-6"
                  >
                    Retour
                  </Button>
                  <Button
                    onClick={handleNextStep}
                    disabled={!formData.fullName || !formData.email || !formData.phone || !formData.agreeContact}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 disabled:opacity-50"
                  >
                    Envoyer la demande
                  </Button>
                </div>
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <Card className="p-6 sticky top-20 bg-muted/30">
                  <h3 className="text-xl font-bold text-foreground mb-6">Résumé de votre demande</h3>
                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Lieux</p>
                      <p className="font-semibold text-foreground">
                        {formData.departLocation} → {formData.returnLocation}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Dates</p>
                      <p className="font-semibold text-foreground">
                        {new Date(formData.departDate).toLocaleDateString('fr-FR')} - {new Date(formData.returnDate).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    {formData.selectedVehicle && (
                      <>
                        <div>
                          <p className="text-muted-foreground">Véhicule</p>
                          <p className="font-semibold text-foreground">
                            {VEHICLES.find((v) => v.id === formData.selectedVehicle)?.brand}{' '}
                            {VEHICLES.find((v) => v.id === formData.selectedVehicle)?.model}
                          </p>
                        </div>
                        {Object.values(formData.addOns).some((v) => v) && (
                          <div>
                            <p className="text-muted-foreground">Options</p>
                            <div className="space-y-1">
                              {formData.addOns.childSeat && <p className="font-semibold text-foreground">• Siège bébé</p>}
                              {formData.addOns.gps && <p className="font-semibold text-foreground">• GPS</p>}
                              {formData.addOns.roofRack && <p className="font-semibold text-foreground">• Coffre de toit</p>}
                              {formData.addOns.additionalDriver && <p className="font-semibold text-foreground">• Conducteur additionnel</p>}
                            </div>
                          </div>
                        )}
                        <div className="border-t border-border pt-4">
                          <p className="text-muted-foreground">Total estimé</p>
                          <p className="text-2xl font-bold text-accent">{price.total} DH</p>
                        </div>
                      </>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  // Success Screen
  if (step === 'success') {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 py-24 flex items-center justify-center">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <div className="mb-8 flex justify-center">
              <CheckCircle2 size={80} className="text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Demande envoyée avec succès</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Votre demande de réservation a été transmise. L&apos;agence vous contactera pour confirmation.
            </p>

            <Card className="p-8 mb-8 bg-accent/5 border-accent/20">
              <div className="space-y-4 text-left">
                <div>
                  <p className="text-sm text-muted-foreground">Numéro de demande</p>
                  <p className="text-2xl font-bold text-foreground">#RES-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-sm text-muted-foreground">Nous vous contacterons à</p>
                  <p className="font-semibold text-foreground">{formData.email}</p>
                  <p className="font-semibold text-foreground">{formData.phone}</p>
                </div>
              </div>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => (window.location.href = '/catalogue')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6"
              >
                Retour au catalogue
              </Button>
              <Button
                onClick={() => (window.location.href = '/')}
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5 font-semibold px-8 py-6"
              >
                Retour à l&apos;accueil
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }
}
