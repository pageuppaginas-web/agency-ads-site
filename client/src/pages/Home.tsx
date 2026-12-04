import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  GraduationCap,
  HeartPulse,
  Menu,
  MessageCircle,
  MousePointerClick,
  PenTool,
  ShoppingBag,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  UtensilsCrossed,
  X,
} from "lucide-react";

const HERO_IMAGE = "/manus-storage/public/async-images/OzSvuw27wJQz2MEjvvkm8R/image-1.webp";
const LOGO_IMAGE = "/images/agency-ads-brasil-compact.svg";
const WHATSAPP_ICON = "/images/whatsapp-icon.png";
const WHATSAPP_URL = "https://wa.me/5577988180629";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Segmentos", href: "#segmentos" },
  { label: "Método", href: "#metodo" },
  { label: "Contato", href: "#contato" },
];

const services = [
  {
    icon: Target,
    number: "01",
    title: "Tráfego pago",
    description: "Campanhas planejadas para alcançar o público certo nos canais digitais mais relevantes para o seu negócio.",
  },
  {
    icon: BarChart3,
    number: "02",
    title: "Gestão de campanhas",
    description: "Acompanhamento próximo da mídia, com análise contínua e ajustes orientados pelos dados disponíveis.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Estratégia digital",
    description: "Um plano conectado aos objetivos, à realidade e ao momento de cada empresa — sem fórmulas prontas.",
  },
  {
    icon: PenTool,
    number: "04",
    title: "Criativos e comunicação",
    description: "Conceitos e peças pensados para apresentar sua oferta com clareza e conversar com cada audiência.",
  },
  {
    icon: MousePointerClick,
    number: "05",
    title: "Geração de oportunidades",
    description: "Estrutura de campanhas e jornadas digitais para apoiar a atração e a qualificação de potenciais clientes.",
  },
  {
    icon: TrendingUp,
    number: "06",
    title: "Análise de resultados",
    description: "Leitura transparente dos indicadores para entender o que está acontecendo e decidir os próximos passos.",
  },
];

const segments = [
  { icon: ShoppingBag, name: "E-commerce", detail: "Lojas e marcas digitais" },
  { icon: HeartPulse, name: "Saúde e bem-estar", detail: "Clínicas, profissionais e serviços" },
  { icon: Building2, name: "Imóveis", detail: "Imobiliárias e mercado imobiliário" },
  { icon: UtensilsCrossed, name: "Restaurantes", detail: "Gastronomia e hospitalidade" },
  { icon: GraduationCap, name: "Educação", detail: "Cursos, escolas e especialistas" },
  { icon: Target, name: "Serviços profissionais", detail: "Consultorias e especialistas" },
  { icon: Store, name: "Negócios locais", detail: "Comércio e serviços da sua região" },
];

const steps = [
  {
    number: "01",
    title: "Entender o cenário",
    description: "Começamos ouvindo sobre sua empresa, seus objetivos, seu público e o que já está em andamento.",
  },
  {
    number: "02",
    title: "Desenhar a estratégia",
    description: "Definimos prioridades, canais, mensagens e um plano de ação alinhado ao momento do negócio.",
  },
  {
    number: "03",
    title: "Acompanhar e evoluir",
    description: "Analisamos os dados disponíveis, compartilhamos aprendizados e ajustamos a rota com transparência.",
  },
];

const indicators = [
  "Oportunidades geradas",
  "Custo por aquisição",
  "Retorno sobre mídia",
  "Conversão das páginas",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const segment = String(formData.get("segment") ?? "").trim();
    const objective = String(formData.get("message") ?? "").trim();
    const message = [
      "Olá, vim pelo site da AGENCY ADS BRASIL e gostaria de conversar.",
      "",
      `Nome: ${name}`,
      `E-mail: ${email}`,
      `Segmento: ${segment}`,
      `Objetivo: ${objective}`,
    ].join("\n");

    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Agency Ads Brasil — início" onClick={closeMenu}>
            <img src={LOGO_IMAGE} alt="Agency Ads Brasil — Marketing Digital, Tráfego Pago, Resultados" />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav id="main-navigation" className={`main-navigation${menuOpen ? " is-open" : ""}`} aria-label="Navegação principal">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a className="nav-cta" href="#contato" onClick={closeMenu}>
              Vamos conversar <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <div id="conteudo">
        <section className="hero-section" id="inicio">
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-mark" /> AGÊNCIA DE MARKETING DIGITAL</p>
              <h1>Mais estratégia.<br />Mais <span>crescimento.</span></h1>
              <p className="hero-description">
                Marketing digital e tráfego pago para empresas que querem avançar com intenção, clareza e decisões orientadas por dados.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contato">
                  Solicite um diagnóstico <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a className="text-link" href="#servicos">
                  Conheça a agência <span className="text-link-arrow">↓</span>
                </a>
              </div>
              <div className="hero-note">
                <span className="hero-note-line" />
                <p>Estratégia orientada por dados.<br /><strong>Campanhas alinhadas às suas metas.</strong></p>
              </div>
            </div>

            <div className="hero-visual" aria-label="Painéis de campanhas digitais e análise de desempenho">
              <div className="visual-orbit orbit-one" aria-hidden="true" />
              <div className="visual-orbit orbit-two" aria-hidden="true" />
              <div className="hero-image-frame">
                <img src={HERO_IMAGE} alt="Painel de campanhas de marketing digital com criativo, segmentação e gráficos de desempenho" />
              </div>
              <div className="visual-label visual-label-top">
                <span className="visual-label-icon"><TrendingUp size={17} /></span>
                <span><strong>Visão de crescimento</strong><small>Estratégia + performance</small></span>
              </div>
              <div className="visual-label visual-label-bottom">
                <span className="visual-label-dot" />
                <span><strong>Dados com direção</strong><small>Decisões mais conscientes</small></span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </div>
              <div className="visual-cross cross-one" aria-hidden="true">+</div>
              <div className="visual-cross cross-two" aria-hidden="true">+</div>
            </div>
          </div>
          <div className="hero-bottom page-width">
            <span>AGENCY ADS BRASIL</span>
            <span className="hero-bottom-line" />
            <span>MARKETING DIGITAL <b>·</b> TRÁFEGO PAGO <b>·</b> RESULTADOS</span>
          </div>
        </section>

        <section className="intro-strip" aria-label="Posicionamento da agência">
          <div className="intro-strip-inner page-width">
            <p>Um parceiro de crescimento para <span>negócios em diferentes momentos.</span></p>
            <a href="#segmentos">Conheça os segmentos <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <section className="section services-section" id="servicos">
          <div className="page-width">
            <div className="section-heading section-heading-split">
              <div>
                <p className="eyebrow"><span className="eyebrow-mark" /> O QUE FAZEMOS</p>
                <h2>Marketing com propósito.<br /><span>Execução com método.</span></h2>
              </div>
              <p className="section-intro">Conectamos estratégia, mídia e comunicação para dar mais consistência ao marketing da sua empresa.</p>
            </div>

            <div className="services-grid">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="service-card" key={service.number}>
                    <div className="service-card-top">
                      <span className="service-icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                      <span className="service-number">{service.number}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#contato" aria-label={`Converse com a Agency Ads sobre ${service.title}`}>
                      Saiba mais <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section segments-section" id="segmentos">
          <div className="page-width">
            <div className="section-heading section-heading-center">
              <p className="eyebrow"><span className="eyebrow-mark" /> DIFERENTES MERCADOS, DIFERENTES PLANOS</p>
              <h2>Estratégia que respeita<br /><span>o seu segmento.</span></h2>
              <p className="section-intro">Cada negócio tem um público, um ciclo e um desafio. Nosso ponto de partida é entender essas particularidades.</p>
            </div>

            <div className="segments-grid">
              {segments.map((segment) => {
                const Icon = segment.icon;
                return (
                  <article className="segment-card" key={segment.name}>
                    <div className="segment-icon"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></div>
                    <div>
                      <h3>{segment.name}</h3>
                      <p>{segment.detail}</p>
                    </div>
                    <ArrowUpRight className="segment-arrow" size={17} aria-hidden="true" />
                  </article>
                );
              })}
            </div>
            <p className="segments-footnote">Seu setor não está na lista? Conte para a gente sobre o seu negócio.</p>
          </div>
        </section>

        <section className="method-section" id="metodo">
          <div className="method-decoration" aria-hidden="true"><span /><span /><span /></div>
          <div className="page-width method-inner">
            <div className="method-heading">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-mark" /> COMO TRABALHAMOS</p>
              <h2>Clareza para<br /><span>cada próximo passo.</span></h2>
              <p>Um processo colaborativo, com comunicação direta e decisões explicadas ao longo do caminho.</p>
              <a className="button button-light" href="#contato">Fale sobre seus objetivos <ArrowRight size={17} aria-hidden="true" /></a>
            </div>

            <div className="steps-list">
              {steps.map((step) => (
                <article className="step-item" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <div className="step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                  <ArrowUpRight className="step-arrow" size={18} aria-hidden="true" />
                </article>
              ))}
              <div className="method-signature"><span /> Estratégia, acompanhamento e transparência.</div>
            </div>
          </div>
        </section>

        <section className="section performance-section" id="resultados">
          <div className="page-width performance-inner">
            <div className="performance-copy">
              <p className="eyebrow"><span className="eyebrow-mark" /> FOCO NO QUE IMPORTA</p>
              <h2>Resultados se acompanham.<br /><span>Não se inventam.</span></h2>
              <p>Os indicadores ganham sentido quando são lidos no contexto do seu negócio. Por isso, cada análise começa com objetivos claros e dados reais.</p>
              <a className="text-link text-link-blue" href="#contato">Converse sobre suas metas <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="indicators-card">
              <div className="indicators-topline">
                <div className="indicators-brand"><span><BarChart3 size={19} /></span><div><strong>Painel de acompanhamento</strong><small>Indicadores alinhados ao seu objetivo</small></div></div>
                <span className="indicators-live"><i /> ANÁLISE CONTÍNUA</span>
              </div>
              <div className="indicators-chart" aria-label="Ilustração abstrata de tendência, sem valores de resultados">
                <div className="chart-labels"><span>VISÃO GERAL</span><span>EVOLUÇÃO</span></div>
                <div className="chart-grid-lines"><i /><i /><i /><i /></div>
                <svg viewBox="0 0 500 150" preserveAspectRatio="none" role="img" aria-label="Linha gráfica abstrata sem dados numéricos">
                  <defs>
                    <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#1674ff" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#1674ff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 122 C35 116 39 96 75 101 S123 123 154 88 S205 74 229 84 S272 58 304 65 S355 84 379 50 S430 46 451 33 S483 29 500 13 L500 150 L0 150 Z" fill="url(#chartFill)" />
                  <path d="M0 122 C35 116 39 96 75 101 S123 123 154 88 S205 74 229 84 S272 58 304 65 S355 84 379 50 S430 46 451 33 S483 29 500 13" fill="none" stroke="#1674ff" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <div className="chart-axis"><span>CONTEXTO</span><span>APRENDIZADOS</span><span>PRÓXIMOS PASSOS</span></div>
              </div>
              <div className="indicators-list">
                {indicators.map((indicator) => <span key={indicator}><span className="indicator-check">✓</span>{indicator}</span>)}
              </div>
              <p className="indicators-note">Exemplos de indicadores — a seleção depende dos objetivos de cada projeto.</p>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div className="contact-glow" aria-hidden="true" />
          <div className="page-width contact-inner">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light"><span className="eyebrow-mark" /> SEU PRÓXIMO PASSO</p>
              <h2>Vamos falar sobre<br /><span>o seu crescimento?</span></h2>
              <p>Conte um pouco sobre a sua empresa e o que você quer alcançar. Vamos entender juntos se faz sentido trabalhar lado a lado.</p>
              <div className="contact-promise"><span><MessageCircle size={18} aria-hidden="true" /></span><p><strong>Conversa sem compromisso</strong><small>Um primeiro papo para entender o momento do seu negócio.</small></p></div>
            </div>

            <div className="contact-panel">
              <div className="contact-panel-heading">
                <span className="contact-panel-icon"><Sparkles size={18} aria-hidden="true" /></span>
              <div><h3>Vamos começar por aqui</h3><p>Preencha os dados para iniciar sua conversa pelo WhatsApp.</p></div>
              </div>
              <form className="contact-form" aria-label="Formulário de contato da AGENCY ADS BRASIL" onSubmit={handleContactSubmit}>
                <label>Seu nome<input type="text" name="name" placeholder="Como podemos chamar você?" autoComplete="name" required /></label>
                <label>E-mail profissional<input type="email" name="email" placeholder="voce@empresa.com.br" autoComplete="email" required /></label>
                <label>O que melhor descreve sua empresa?
                  <select name="segment" defaultValue="" required>
                    <option value="" disabled>Selecione um segmento</option>
                    <option>E-commerce</option>
                    <option>Saúde e bem-estar</option>
                    <option>Imóveis</option>
                    <option>Restaurantes</option>
                    <option>Educação</option>
                    <option>Serviços profissionais</option>
                    <option>Negócios locais</option>
                    <option>Outro segmento</option>
                  </select>
                </label>
                <label>O que você gostaria de melhorar?
                  <textarea name="message" rows={3} placeholder="Conte um pouco sobre os seus objetivos..." required />
                </label>
                <button className="button button-submit" type="submit">
                  <img src={WHATSAPP_ICON} alt="" aria-hidden="true" />
                  Abrir conversa no WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
                </button>
                <p className="form-note">O WhatsApp abrirá com seus dados prontos para você revisar e enviar. Nada é enviado antes da sua confirmação.</p>
              </form>
            </div>
          </div>
        </section>
      </div>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <a className="footer-brand" href="#inicio" aria-label="Agency Ads Brasil — voltar ao início">
            <img src={LOGO_IMAGE} alt="Agency Ads Brasil" />
          </a>
          <p>Marketing digital, tráfego pago<br />e crescimento com estratégia.</p>
          <nav aria-label="Links do rodapé">
            <a href="#servicos">Serviços</a>
            <a href="#segmentos">Segmentos</a>
            <a href="#metodo">Método</a>
            <a href="#contato">Contato</a>
          </nav>
          <a className="footer-up" href="#inicio" aria-label="Voltar ao início"><ArrowUpRight size={18} /></a>
        </div>
        <div className="footer-bottom page-width">
          <span>© {new Date().getFullYear()} AGENCY ADS BRASIL. Todos os direitos reservados.</span>
          <span>Presença digital com estratégia.</span>
        </div>
      </footer>
    </main>
  );
}
