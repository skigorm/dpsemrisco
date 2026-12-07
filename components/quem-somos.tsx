import { FileCheck2, ShieldCheck, Lock } from 'lucide-react'

const pilares = [
  {
    icon: FileCheck2,
    title: 'Clareza',
    text: 'Transformamos números e documentos em informações claras que apoiam decisões melhores.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance',
    text: 'Acompanhamos o cumprimento das suas obrigações com precisão, reduzindo riscos e mantendo a empresa em dia.',
  },
  {
    icon: Lock,
    title: 'Segurança',
    text: 'Protegemos dados e processos com confidencialidade, confiabilidade e controles rigorosos.',
  },
]

export function QuemSomos() {
  return (
    <section id="quem-somos" className="scroll-mt-[70px] bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-dark">
              Quem somos
            </p>
            <h2 className="mt-4 text-balance font-heading text-2xl font-bold leading-tight text-navy sm:text-3xl lg:text-4xl">
              Uma parceria técnica, próxima e orientada ao seu negócio
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-graphite/80">
            <p>
              O DP Sem Risco e a MA Contabilidade uniram forças para oferecer
              soluções completas e integradas que simplificam a sua gestão e
              fortalecem as suas decisões.
            </p>
            <p>
              Somos uma parceria que une experiência em contabilidade, rotinas
              fiscais, departamento pessoal, gestão financeira e perícia
              contábil e trabalhista. Atuamos com organização, conformidade e
              informações técnicas para apoiar decisões mais seguras.
            </p>
          </div>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {pilares.map((p) => {
            const Icon = p.icon
            return (
              <li key={p.title} className="rounded-xl border border-line bg-background p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-navy">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite/80">{p.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
