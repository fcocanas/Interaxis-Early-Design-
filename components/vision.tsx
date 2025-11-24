import { Sparkles, Brain, Rocket } from "lucide-react"

export function Vision() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Nuestra visión</h2>
          <p className="mt-2 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            El futuro del diseño AEC
          </p>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-secondary">
            En Interaxis creemos que las mejores decisiones se toman en etapas tempranas
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <p className="text-center text-pretty text-lg leading-relaxed text-muted-foreground">
            Impulsamos la iteración y la integración temprana de especialidades para detectar ineficiencias, optimizar
            costos, obtener cubicaciones y lograr eficiencia constructiva desde la cabida y el anteproyecto.
          </p>

          {/* Vision roadmap */}
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            <div className="relative rounded-2xl border bg-card p-8 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
                <Sparkles className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-accent">Early Design</h3>
              <p className="mt-4 text-sm text-muted-foreground">
                Optimización del diseño en edad temprana con datos reales
              </p>
              <div className="mt-4 inline-flex rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary">
                Disponible ahora
              </div>
            </div>

            <div className="relative rounded-2xl border bg-card p-8 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Brain className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-accent">Predictive Design</h3>
              <p className="mt-4 text-sm text-muted-foreground">
                Modelos predictivos que anticipan costos y eficiencia
              </p>
              <div className="mt-4 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                En desarrollo
              </div>
            </div>

            <div className="relative rounded-2xl border bg-card p-8 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Rocket className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-accent">Generative Design</h3>
              <p className="mt-4 text-sm text-muted-foreground">IA que genera y optimiza diseños automáticamente</p>
              <div className="mt-4 inline-flex rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                En desarrollo
              </div>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border bg-gradient-to-br from-primary/10 to-secondary/10 p-8 text-center lg:p-12">
            <p className="text-balance text-xl font-semibold text-secondary">
              Nuestra visión es avanzar hacia un modelo predictivo y generativo, donde el diseño se optimiza con datos
              reales e inteligencia artificial
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
