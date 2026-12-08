import { ArrowRight } from 'lucide-react'
import { WhatsAppIcon } from '@/components/whatsapp-icon'
import { parceiro, site } from '@/lib/site'

export function MaHero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-navy-deep pt-[70px]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-light">
            MA Contabilidade &nbsp;|&nbsp; em parceria com o DP Sem Risco
          </p>

          <h1 className="mt-5 text-balance font-heading text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[2.75rem]">
            Contabilidade clara, técnica e sem riscos desnecessários.
          </h1>

          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/80 sm:text-lg">
            Contabilidade, rotinas fiscais, folha de pagamento e gestão
            financeira para empresas, sob responsabilidade do contador{' '}
            {parceiro.responsavel} ({parceiro.crc}).
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-md bg-orange px-6 py-3 text-sm font-semibold text-navy-deep transition-colors hover:bg-orange-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Solicitar orçamento
            </a>
            <a
              href={site.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </a>
          </div>

          <a
            href="/#atuacao"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-orange-light transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Sou escritório de advocacia: conheça o DP Sem Risco
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
