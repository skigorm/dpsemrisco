import { responsaveis } from '@/lib/site'

export function Responsaveis() {
  return (
    <section id="responsaveis" className="scroll-mt-[70px] bg-ice">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-dark">
            Responsáveis técnicos
          </p>
          <h2 className="mt-4 text-balance font-heading text-2xl font-bold leading-tight text-navy sm:text-3xl lg:text-4xl">
            Cada frente com seu responsável
          </h2>
          <p className="mt-5 text-pretty text-base leading-relaxed text-graphite/80">
            Transparência sobre quem responde por cada tipo de serviço.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {responsaveis.map((r) => (
            <article key={r.empresa} className="rounded-xl border border-line bg-background p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-dark">
                {r.empresa}
              </p>
              <h3 className="mt-3 font-heading text-xl font-bold leading-tight text-navy sm:text-2xl">
                {r.nome}
              </h3>
              <p className="mt-3 border-b border-line pb-4 text-sm text-graphite/75">{r.funcao}</p>
              <ul className="mt-4 space-y-2.5 text-sm text-graphite">
                {r.itens.map((item) => (
                  <li key={item} className="relative pl-4">
                    <span aria-hidden="true" className="absolute left-0 top-[0.55em] h-1.5 w-1.5 rounded-full bg-orange" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
