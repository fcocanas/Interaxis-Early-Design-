import { Code2, Layers, FileCheck } from "lucide-react"

export function HowItWorks() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-secondary">El motor de la automatización</h2>
          <p className="mt-2 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Cómo funciona
          </p>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            DS Building automatiza la creación de modelos BIM en Revit para acelerar el proceso de diseño
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="relative">
            {/* Connection line */}
            <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-border lg:block" />

            {/* Steps */}
            <div className="space-y-12">
              {/* Step 1 */}
              <div className="relative grid gap-8 lg:grid-cols-2 lg:gap-12">
                <div className="lg:text-right">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full text-primary-foreground lg:float-right lg:ml-4 bg-accent">
                    <Layers className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold lg:mt-0 text-accent">Tipologías Revit</h3>
                  <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                    Defines la tipología base con tus parámetros de diseño. Nosotros hacemos las variaciones
                    automáticamente.
                  </p>
                </div>
                <div className="hidden lg:block" />
              </div>

              {/* Step 2 */}
              <div className="relative grid gap-8 lg:grid-cols-2 lg:gap-12">
                <div className="hidden lg:block" />
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground lg:mr-4">
                    <Code2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold lg:mt-0 text-accent">DS Building</h3>
                  <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                    Software que automatiza la generación del edificio completo con especialidades integradas. Itera el
                    número de tipologías, núcleos y pisos con total flexibilidad.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative grid gap-8 lg:grid-cols-2 lg:gap-12">
                <div className="lg:text-right">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full text-primary-foreground lg:float-right lg:ml-4 bg-accent">
                    <FileCheck className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold lg:mt-0 text-accent">Modelo Revit coordinado</h3>
                  <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                    Exporta el modelo completo a Revit con documentación y cubicación lista para ser utilizada en
                    desarrollo.
                  </p>
                </div>
                <div className="hidden lg:block" />
              </div>
            </div>
          </div>

          {/* Feature highlight */}
          <div className="mt-16 rounded-2xl border bg-gradient-to-br from-primary/5 to-secondary/5 p-8 lg:p-12">
            <h3 className="text-2xl font-bold text-secondary">Diseña, modifica y actualiza con total flexibilidad</h3>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Podemos iterar el número de tipologías, núcleos y pisos con total flexibilidad. Cada cambio se refleja
              automáticamente en el modelo BIM completo.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
