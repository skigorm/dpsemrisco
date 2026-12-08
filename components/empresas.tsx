'use client'

import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { servicosEmpresas } from '@/lib/servicos-empresas'

export function Empresas({ base = '' }: { base?: string }) {
  const [active, setActive] = useState(0)
  const servico = servicosEmpresas[active]

  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    const total = servicosEmpresas.length
    let next = i
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % total
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + total) % total
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = total - 1
    else return
    e.preventDefault()
    setActive(next)
    document.getElementById(`empresa-tab-${next}`)?.focus()
  }

  return (
    <section id="empresas" className="scroll-mt-[70px] bg-navy-deep">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-light">
            Para empresas
          </p>
          <h2 className="mt-4 text-balance font-heading text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
            Informações confiáveis para decisões mais seguras
          </h2>
          <p className="mt-5 text-pretty text-base leading-relaxed text-white/80">
            Contabilidade, rotinas fiscais, folha de pagamento e gestão
            financeira. Selecione um serviço para ver o que entregamos.
          </p>
          {!base && (
            <a
              href="/macontabilidade"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-orange-light transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Conheça a MA Contabilidade
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.3fr]">
          <div
            role="tablist"
            aria-label="Serviços para empresas"
            aria-orientation="vertical"
            className="flex gap-2 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-2 lg:flex-col lg:overflow-visible"
          >
            {servicosEmpresas.map((s, i) => {
              const selected = i === active
              return (
                <button
                  key={s.nome}
                  id={`empresa-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="empresa-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-md px-4 py-3 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:shrink ${
                    selected
                      ? 'bg-orange font-semibold text-navy-deep'
                      : 'font-medium text-white/90 hover:bg-white/10'
                  }`}
                >
                  <span className="whitespace-nowrap lg:whitespace-normal">{s.nome}</span>
                  <span className="hidden text-xs tabular-nums opacity-70 lg:inline">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>

          <div
            id="empresa-panel"
            role="tabpanel"
            aria-labelledby={`empresa-tab-${active}`}
            tabIndex={0}
            className="rounded-xl bg-white p-6 shadow-xl sm:p-8 lg:sticky lg:top-24 lg:self-start"
          >
            <h3 className="font-heading text-xl font-bold text-navy sm:text-2xl">{servico.nome}</h3>
            <p className="mt-3 text-sm font-semibold text-orange-dark">{servico.resumo}</p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-graphite/60">
              O que entregamos
            </p>
            <ul className="mt-3 grid gap-2.5">
              {servico.itens.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-graphite">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-dark" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={`${base || '/'}?servico=${encodeURIComponent(servico.nome)}#contato`}
              className="mt-8 inline-flex items-center justify-center rounded-md bg-orange px-6 py-3 text-sm font-semibold text-navy-deep transition-colors hover:bg-orange-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              Solicitar orçamento deste serviço
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
