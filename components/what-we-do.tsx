import { Zap, Target, TrendingUp } from "lucide-react"

export function WhatWeDo() {
  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-semibold leading-7 text-primary text-3xl">Nuestro propósito</h2>
          <p className="mt-2 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            ¿Qué hacemos?
          </p>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Aceleramos el trabajo entre arquitectura y evaluación de proyecto para maximizar la cantidad de opciones viables en el menor tiempo posible
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="relative overflow-hidden rounded-2xl border bg-card p-8 transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-accent">Evaluaciones iniciales</h3>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                Ayudamos a las empresas a evaluar cabidas y anteproyectos con datos reales y cubicaciones tempranas
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border bg-card p-8 transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                <Target className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-accent">Optimización de tipologías</h3>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                Iteramos rápidamente sobre diferentes configuraciones de edificios para encontrar la solución más
                eficiente
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border bg-card p-8 transition-all hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-accent">Coordinación temprana</h3>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                Integramos especialidades desde el inicio para detectar ineficiencias y optimizar costos constructivos
              </p>
            </div>
          </div>
        </div>

        {/* Challenge section */}
        <div className="mx-auto mt-20 max-w-4xl rounded-2xl border bg-card p-8 lg:p-12">
          <h3 className="text-2xl font-bold text-secondary">El desafío actual del diseño habitacional</h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div>
              <div className="text-sm font-semibold uppercase tracking-wide text-accent">Iteraciones limitadas</div>
              <p className="mt-2 text-sm text-muted-foreground">
                El tiempo disponible restringe el análisis de alternativas
              </p>
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-wide text-accent">Costos variables</div>
              <p className="mt-2 text-sm text-muted-foreground">Cubicaciones exactas solo en etapas avanzadas</p>
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-wide text-accent">Coordinación desafiante</div>
              <p className="mt-2 text-sm text-muted-foreground">Ajustes tardíos entre arquitectura y especialidades</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
