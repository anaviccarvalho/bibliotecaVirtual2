import { Separator } from "@/components/ui/separator"

export default function Footer() {
  return (
    <footer className="mt-8 bg-card">
      <Separator />
      <div className="mx-auto flex max-w-6xl flex-col gap-4 p-4 text-sm sm:flex-row sm:justify-between">
        <section>
          <h2 className="font-semibold">Horário de funcionamento</h2>
          <p className="text-muted-foreground">Segunda a sexta: 7h às 17h</p>
          <p className="text-muted-foreground">Sábado: 7h às 10h</p>
        </section>

        <nav aria-label="Links úteis">
          <h2 className="font-semibold">Links</h2>
          <ul className="flex flex-col gap-1 text-muted-foreground">
            <li>
              <a href="#" className="hover:underline focus:underline focus:outline-none focus:ring-2 focus:ring-primary/40">
                Regulamento
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline focus:underline focus:outline-none focus:ring-2 focus:ring-primary/40">
                Contato
              </a>
            </li>
          </ul>
        </nav>

        <section>
          <h2 className="font-semibold">Endereço</h2>
          <p className="text-muted-foreground">Rua Espirito Santo, 397</p>
        </section>
      </div>
    </footer>
  )
}