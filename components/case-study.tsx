import { CheckCircle2, TrendingDown } from 'lucide-react'

export function CaseStudy() {
  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          
          <p className="mt-2 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Decisiones estratégicas basadas en datos medibles del modelo
          </p>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Analiza tu proyecto con datos reales para tomar decisiones informadas desde el inicio
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <div className="rounded-2xl border border-primary/20 bg-card p-8 shadow-lg shadow-primary/5">
            <h3 className="text-center text-2xl font-bold text-secondary">Resultados obtenidos</h3>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Al optimizar con datos medibles del modelo BIM, se obtuvieron reducciones significativas:
            </p>
            <div className="mt-10 space-y-6">
              <div className="flex flex-col items-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/5 p-8 text-center transition-transform hover:scale-105 gap-px">
                <TrendingDown className="h-8 w-8 text-secondary" />
                <div className="font-bold text-secondary text-3xl">Hasta 0.5 UF/m²</div>
                <div className="text-base text-muted-foreground">Reducción en costo total del proyecto</div>
              </div>
              <div className="flex flex-col items-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/5 p-8 text-center transition-transform hover:scale-105 gap-0">
                <TrendingDown className="h-8 w-8 text-accent" />
                <div className="font-bold text-accent text-3xl">Hasta 10%</div>
                <div className="text-base text-muted-foreground">Reducción en obra gruesa</div>
              </div>
              <div className="flex flex-col items-center rounded-xl bg-gradient-to-br from-secondary/10 to-primary/10 p-8 text-center transition-transform hover:scale-105 gap-px">
                <CheckCircle2 className="h-8 w-8 text-secondary" />
                <div className="font-semibold text-accent text-3xl">Análisis con datos reales</div>
                <div className="text-base text-muted-foreground">Cubicaciones exactas desde el anteproyecto</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
