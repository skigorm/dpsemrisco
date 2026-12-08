import Image from 'next/image'
import { Phone, Mail } from 'lucide-react'
import { parceiro, site } from '@/lib/site'

export function MaFooter() {
  return (
    <footer className="bg-navy-deep">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <div className="inline-block rounded-lg bg-white px-4 py-3">
              <Image
                src="/logo-ma-contabilidade.png"
                alt="Logo MA Contabilidade"
                width={1000}
                height={265}
                loading="lazy"
                className="h-9 w-auto"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Contabilidade, rotinas fiscais, folha de pagamento e BPO
              financeiro para empresas, em parceria com o DP Sem Risco.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-light">
              Contato
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>
                <a href={site.whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-white">
                  <Phone className="h-4 w-4 text-orange-light" aria-hidden="true" />
                  {site.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
                  <Mail className="h-4 w-4 text-orange-light" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href="/" className="transition-colors hover:text-white">
                  DP Sem Risco: cálculos trabalhistas e advocacia
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 space-y-3 border-t border-white/10 pt-8 text-sm text-white/55">
          <p>
            Responsável técnico: {parceiro.responsavel} ({parceiro.crc}).
          </p>
          <p>{parceiro.razaoSocial}, CNPJ {parceiro.cnpj}.</p>
          <p>
            Este site tem caráter informativo. Cada demanda é analisada de
            acordo com suas particularidades e documentação disponível.
          </p>
          <p>© 2026 MA Contabilidade e DP Sem Risco. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
