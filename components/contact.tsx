"use client"

import { useState } from "react"

import type React from "react"
import { Mail, Phone, Linkedin } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contacto" className="bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Contacto</h2>
          <p className="mt-2 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Conversemos sobre tu proyecto
          </p>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-accent">
            Agenda una reunión para conocer cómo Interaxis Early Design puede optimizar tus desarrollos
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-xl">
          <div className="rounded-2xl border bg-card p-8">
            <h3 className="text-xl font-semibold text-card-foreground">Francisco Cañas</h3>
            <p className="mt-2 text-sm text-muted-foreground">Fundador Interaxis</p>
            <p className="text-sm text-muted-foreground">Ingeniero Civil Estructural - PUC</p>

            <div className="mt-8 space-y-4">
              <a
                href="mailto:francisco.canas@interaxis.cl"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <span>francisco.canas@interaxis.cl</span>
              </a>
              <a
                href="tel:+56997792407"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <span>+569 9779 2407</span>
              </a>
              <a
                href="https://www.linkedin.com/in/francisco-ca%C3%B1as-gar%C3%ADn-97ab6522/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Linkedin className="h-5 w-5 text-primary" />
                </div>
                <span>Mi perfil</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
