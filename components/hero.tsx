import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a2a4012_1px,transparent_1px),linear-gradient(to_bottom,#1a2a4012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-12 flex items-center justify-center">
            <Image
              src="/logo-interaxis-white.png"
              alt="Interaxis Logo"
              width={300}
              height={100}
              className="h-auto w-64 sm:w-80"
              priority
            />
          </div>

          <div className="mb-8">
            <h1 className="text-6xl font-bold tracking-wide text-primary sm:text-7xl lg:text-8xl">EARLY DESIGN</h1>
          </div>

          {/* Main headline - tamaño reducido */}
          <p className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl text-muted-foreground">
            Decisiones más rápidas, edificios más eficientes
          </p>

          {/* Subheadline */}
          <p className="mt-6 text-pretty text-lg leading-relaxed sm:text-xl text-destructive-foreground">
            Metodología + Tecnología que optimiza estructura, terminaciones y especialidades en una edad temprana
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="group w-full sm:w-auto" asChild>
              <a href="#contacto">
                Contacto
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="rounded-xl border bg-card p-6">
              <div className="text-2xl font-bold text-accent">MODELO BIM</div>
              <div className="mt-2 text-muted-foreground uppercase text-lg">Instantáneo</div>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <div className="text-2xl font-bold text-accent">CUBICACIONES</div>
              <div className="mt-2 text-muted-foreground uppercase text-lg">En minutos</div>
            </div>
            <div className="rounded-xl border bg-card p-6">
              <div className="text-2xl font-bold text-accent">EFICIENTA</div>
              <div className="mt-2 text-muted-foreground uppercase text-lg">Tu proyecto</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
