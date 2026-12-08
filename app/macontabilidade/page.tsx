import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { MaHero } from '@/components/ma-hero'
import { QuemSomos } from '@/components/quem-somos'
import { Empresas } from '@/components/empresas'
import { Responsaveis } from '@/components/responsaveis'
import { Contato } from '@/components/contato'
import { Faq } from '@/components/faq'
import { MaFooter } from '@/components/ma-footer'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { navMa, site } from '@/lib/site'
import { faqsMa } from '@/lib/faq-ma'

const title = 'MA Contabilidade | Contabilidade, Fiscal, Folha e BPO Financeiro'
const description =
  'MA Contabilidade, em parceria com o DP Sem Risco: contabilidade, rotinas fiscais, folha de pagamento e BPO financeiro para empresas.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/macontabilidade' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: `${site.url}/macontabilidade`,
    siteName: 'MA Contabilidade',
    title,
    description,
    images: [{ url: '/og-image-ma.jpg', width: 1200, height: 630, alt: 'MA Contabilidade em parceria com o DP Sem Risco' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image-ma.jpg'] },
}

export default function Page() {
  return (
    <>
      <SiteHeader items={navMa} variant="ma" contatoHref="#contato" />
      <main>
        <MaHero />
        <QuemSomos />
        <Empresas base="/macontabilidade" />
        <Responsaveis />
        <Contato />
        <Faq items={faqsMa} />
      </main>
      <MaFooter />
      <WhatsAppFloat />
    </>
  )
}
