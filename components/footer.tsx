import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-interaxis-white.png"
              alt="Interaxis Logo"
              width={150}
              height={50}
              className="h-auto w-32"
            />
          </div>

          <div className="text-center text-sm text-muted-foreground sm:text-right">
            <p>© 2025 Interaxis. Todos los derechos reservados.</p>
            <p className="mt-1">Innovación y digitalización AEC</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
