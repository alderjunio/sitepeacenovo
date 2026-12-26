/**
 * Configuração institucional centralizada — Peace Contabilidade® (2027)
 * Mantém todos os dados reais em um único módulo para facilitar atualizações
 * anuais (ex.: anos de mercado) e futura integração com API.
 */
export const SITE_CONFIG = Object.freeze({
  brandName: 'Peace Contabilidade®',
  shortBrand: 'Peace Contabilidade',
  logos: {
    lightSurface: 'logos/logo_peace_registrada.png',
    darkSurface: 'assets/media/logos/logo-peace-registrada-escuro.png',
    founderPhoto: 'logos/wenderson.png'
  },
  heroVideo: {
    enabled: false, // Ativar como true apenas quando inserir institucional.mp4 em assets/media/video/
    mp4: 'assets/media/video/institucional.mp4',
    webm: 'assets/media/video/institucional.webm'
  },
  year: 2027,
  ceo: 'Wenderson Ferreira Moreno',
  location: 'Boa Vista, RR',
  // Dados legais obrigatórios (CFC NBC PG 01 e Decreto nº 7.962/2013)
  legal: {
    corporateName: '', // Confirmar e preencher Razão Social se desejar exibir além do CNPJ
    cnpj: '64.078.839/0001-25',
    companyCrc: '', // Preencher caso possua registro PJ separado no CRC-RR
    fullAddress: 'Alameda Antares, 198 — Cidade Satélite, Boa Vista - RR, CEP 69317-480',
    technicalResponsible: {
      name: 'Wenderson Ferreira Moreno',
      category: 'Contador',
      crc: 'CRC-RR RR-001587/O'
    }
  },
  slogan: 'Transparência e confiança para o seu negócio.',
  heroHeadline:
    'Tenha uma contabilidade ao seu lado, trabalhando junto para o sucesso do seu negócio',
  heroSubheadline:
    'Assessoria contábil, fiscal e trabalhista em Boa Vista (RR) guiada por acuracidade, qualidade, inovação e respeito à cultura da sua empresa.',
  compassQuote:
    'O contador é a bússola de uma empresa. Com base nos elementos que ele fornece, o empresário sabe se vai ter sucesso ou insucesso. A Contabilidade dá uma dimensão do que passou e a projeção do futuro.',
  principles: [
    {
      title: 'Acuracidade',
      description: 'Exatidão e precisão em cada apuração fiscal, folha e demonstração contábil.'
    },
    {
      title: 'Qualidade',
      description: 'Processos estruturados e atendimento próximo para decisões empresariais seguras.'
    },
    {
      title: 'Inovação',
      description: 'Tecnologia aplicada à rotina contábil para agilizar entregas e dar visibilidade.'
    },
    {
      title: 'Respeito à cultura do cliente',
      description: 'Soluções adaptadas à realidade, ao porte e ao momento de cada negócio.'
    }
  ],
  contact: {
    phoneDisplay: '(95) 99119-2528',
    whatsappNumber: '5595991192528',
    defaultWhatsappText:
      'Olá! Gostaria de falar com a Peace Contabilidade sobre soluções para minha empresa.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Peace+Contabilidade+Alameda+Antares+198+Cidade+Satelite+Boa+Vista+RR',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Peace%20Contabilidade%2C%20Alameda%20Antares%20198%2C%20Cidade%20Sat%C3%A9lite%2C%20Boa%20Vista%20-%20RR&t=&z=16&ie=UTF8&iwloc=&output=embed'
  },
  metrics: [
    {
      value: '16',
      suffix: ' anos',
      label: 'Anos de mercado',
      detail: 'Experiência consolidada orientando empresários em Boa Vista e Roraima.'
    },
    {
      value: '240+',
      suffix: '',
      label: 'Clientes atendidos',
      detail: 'Empresas de comércio, serviços, profissionais liberais e MEIs acompanhados de perto.'
    },
    {
      value: '2.000+',
      suffix: '',
      label: 'Projetos concluídos',
      detail: 'Aberturas, regularizações, planejamentos tributários e entregas estratégicas.'
    }
  ],
  navigation: [
    { label: 'Início', anchor: '#inicio', path: 'index.html#inicio' },
    { label: 'Serviços', anchor: '#servicos', path: 'index.html#servicos' },
    { label: 'Sobre', anchor: '#sobre', path: 'index.html#sobre' },
    { label: 'Blog', anchor: 'blog/', path: 'blog/' },
    { label: 'Contato', anchor: '#contato', path: 'index.html#contato' }
  ],
  internalLogin: {
    label: 'Login',
    title: 'Acessar sistema interno Peace Contabilidade®',
    url: 'https://app.peacecontabilidade.com'
  },
  legalLinks: [
    { label: 'Termos de Uso', path: 'termos-de-uso/' },
    { label: 'Política de Privacidade', path: 'privacidade/' }
  ],
  usefulLinks: [
    {
      label: 'Emissão CNPJ',
      description: 'Comprovante de Inscrição e Situação Cadastral (Receita Federal)',
      url: 'https://solucoes.receita.fazenda.gov.br/Servicos/cnpjreva/Cnpjreva_Solicitacao.asp'
    },
    {
      label: 'SEFAZ RR',
      description: 'Secretaria de Estado da Fazenda de Roraima',
      url: 'https://www.sefaz.rr.gov.br/'
    },
    {
      label: 'Portal NFS-e',
      description: 'Portal Nacional da Nota Fiscal de Serviço Eletrônica',
      url: 'https://www.nfse.gov.br/'
    },
    {
      label: 'Suframa',
      description: 'Superintendência da Zona Franca de Manaus e ALC Boa Vista',
      url: 'https://www.gov.br/suframa'
    },
    {
      label: 'Saatri (Boa Vista)',
      description: 'Portal de Auto Atendimento Tributário da Prefeitura de Boa Vista',
      url: 'https://boavista.saatri.com.br/'
    },
    {
      label: 'JUCERR',
      description: 'Junta Comercial do Estado de Roraima',
      url: 'https://www.jucerr.rr.gov.br/'
    }
  ],
  // Substituir pelas URLs exatas dos perfis oficiais antes da publicação final
  socialLinks: [
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
    { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/' }
  ],
  developerCredit: 'Desenvolvido por Alder Junio',
  api: {
    mode: 'mock', // 'mock' no MVP 2027; alterar para 'remote' quando integrar a API
    baseUrl: 'https://javaapi.peacecontabilidade.com/api/v1'
  }
});

/**
 * Monta URL oficial de WhatsApp com mensagem pré-preenchida.
 * @param {string} [customMessage]
 * @returns {string}
 */
export function buildWhatsAppUrl(customMessage = SITE_CONFIG.contact.defaultWhatsappText) {
  const encoded = encodeURIComponent(customMessage);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encoded}`;
}
