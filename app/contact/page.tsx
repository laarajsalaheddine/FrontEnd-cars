'use client'

import { useState } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: any) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-primary/5 to-transparent py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-bold text-foreground mb-3">Nous contacter</h1>
            <p className="text-lg text-muted-foreground">
              Nous sommes là pour répondre à vos questions
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Info Cards */}
            <Card className="p-6 bg-white">
              <div className="flex gap-4">
                <Phone className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-foreground mb-2">Téléphone</h3>
                  <p className="text-muted-foreground">+212 5 22 12 34 56</p>
                  <p className="text-sm text-muted-foreground mt-1">Lun-Dim: 8h-20h</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white">
              <div className="flex gap-4">
                <Mail className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-foreground mb-2">Email</h3>
                  <p className="text-muted-foreground">contact@carrentalbuddy.ma</p>
                  <p className="text-sm text-muted-foreground mt-1">Réponse en 24h</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white">
              <div className="flex gap-4">
                <MapPin className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-foreground mb-2">Adresse</h3>
                  <p className="text-muted-foreground">123 Avenue Mohammed V</p>
                  <p className="text-muted-foreground">Casablanca, 20000</p>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <Card className="p-8 bg-white">
              <h2 className="text-2xl font-bold text-foreground mb-6">Envoyez-nous un message</h2>
              
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <p className="text-green-800 font-semibold mb-2">Message envoyé avec succès!</p>
                  <p className="text-sm text-green-700">Nous vous répondrons dans les 24 heures.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nom complet</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type="tel"
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email"
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject">Sujet</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-11">
                    Envoyer le message
                  </Button>
                </form>
              )}
            </Card>

            {/* Hours of Operation */}
            <Card className="p-8 bg-white">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Clock size={24} className="text-accent" />
                Horaires
              </h2>
              
              <div className="space-y-4">
                <div className="flex justify-between pb-3 border-b">
                  <span className="font-semibold text-foreground">Lundi - Vendredi</span>
                  <span className="text-muted-foreground">8h00 - 19h00</span>
                </div>
                <div className="flex justify-between pb-3 border-b">
                  <span className="font-semibold text-foreground">Samedi</span>
                  <span className="text-muted-foreground">9h00 - 18h00</span>
                </div>
                <div className="flex justify-between pb-3 border-b">
                  <span className="font-semibold text-foreground">Dimanche</span>
                  <span className="text-muted-foreground">10h00 - 17h00</span>
                </div>
                <div className="flex justify-between pt-3">
                  <span className="font-semibold text-foreground">Jours fériés</span>
                  <span className="text-muted-foreground">Sur appel</span>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t">
                <h3 className="font-bold text-foreground mb-4">Besoin d&apos;une aide rapide?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Notre équipe de support est disponible pour répondre à vos questions.
                </p>
                <Button variant="outline" className="w-full">
                  Appeler le support
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
