import { useMemo, useRef, useState } from 'react';
import {
  Car,
  ChevronLeft,
  ChevronRight,
  Instagram,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { DiscoBallHanging, DiscoBallMiniIcon } from './components/DiscoBall';
import {
  ADMIN_CONTACTS,
  UBER_CONFIANCA,
  profissionais,
  type Profissional,
} from './data/profissionais';

type ActiveTab = 'diretorio' | 'uber';

const TAG_STYLES = [
  'bg-[#C8F946] border-[#B5EA32] text-[#1A2E05]',
  'bg-[#EFE8FF] border-[#E2D4FE] text-[#5B21B6]',
  'bg-[#FCE7F3] border-[#FBCFE8] text-[#9D174D]',
  'bg-[#E0F2FE] border-[#BAE6FD] text-[#0369A1]',
] as const;

function InfinityMark({ hero = false }: { hero?: boolean }) {
  return (
    <>
      <span className="sr-only">x</span>
      <svg
        viewBox="0 0 40 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`inline-block align-baseline mx-[0.02em] ${
          hero
            ? 'w-[0.92em] h-[0.54em] translate-y-[0.04em] drop-shadow-[2px_3px_0_rgba(34,211,238,0.45)]'
            : 'w-[0.94em] h-[0.55em] translate-y-[0.05em]'
        }`}
      >
        <path
          d="M11.2 18.2C6.8 18.2 3.3 14.9 3.3 11C3.3 7.1 6.8 3.8 11.2 3.8C15.9 3.8 18.2 8.2 20 11C21.8 13.8 24.1 18.2 28.8 18.2C33.2 18.2 36.7 14.9 36.7 11C36.7 7.1 33.2 3.8 28.8 3.8C24.1 3.8 21.8 8.2 20 11C18.2 13.8 15.9 18.2 11.2 18.2Z"
          stroke="#7C3AED"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );
}

function BrandWordmark({ hero = false }: { hero?: boolean }) {
  return (
    <span>
      Cone
      <InfinityMark hero={hero} />
      ão{' '}
      <span className={hero ? 'eletronic-word' : 'text-[#7C3AED]'}>
        Eletronic
      </span>{' '}
      Girls
    </span>
  );
}

function formatWhatsAppUrl(phone: string) {
  const digits = phone.replace(/\D/g, '');
  return `https://wa.me/${digits}`;
}

function formatPhoneDisplay(phone: string) {
  const d = phone.replace(/\D/g, '');
  if (d.length === 13 && d.startsWith('55')) {
    return `(${d.slice(2, 4)}) ${d.slice(4, 9)}-${d.slice(9)}`;
  }
  if (d.length === 12 && d.startsWith('55')) {
    return `(${d.slice(2, 4)}) ${d.slice(4, 8)}-${d.slice(8)}`;
  }
  return phone;
}

function formatInstagramUrl(handle: string) {
  const clean = handle.trim().replace(/^@/, '');
  return `https://instagram.com/${clean}`;
}

function formatLocation(p: Profissional) {
  const end = p.endereco?.trim();
  const cid = p.cidade?.trim();
  if (end && cid) {
    if (end.toLowerCase() === cid.toLowerCase()) {
      return cid;
    }
    return `${end} · ${cid}`;
  }
  return end || cid || '';
}

function ProfileCard({ p }: { p: Profissional }) {
  const locationText = formatLocation(p);
  const hasInsta = Boolean(p.insta && p.insta.trim().length > 0);

  return (
    <article className="bg-white rounded-[22px] border border-[#ECE8F3] p-6 shadow-[0_4px_20px_rgba(80,40,120,0.04)] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(124,58,237,0.09)] transition-all duration-200 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <h3 className="text-[19px] font-bold text-[#1E1B24] leading-snug">
            {p.nome}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          {p.area.map((tag, idx) => (
            <span
              key={`${tag}-${idx}`}
              className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold leading-tight ${
                TAG_STYLES[idx % TAG_STYLES.length]
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {locationText ? (
          <div className="flex items-start gap-1.5 text-xs font-medium text-[#6B6575] leading-relaxed">
            <MapPin
              className="w-3.5 h-3.5 text-[#8B8299] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{locationText}</span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#6B6575]">
            <Car
              className="w-3.5 h-3.5 text-[#7C3AED] shrink-0"
              aria-hidden="true"
            />
            <span>WhatsApp {formatPhoneDisplay(p.whats)}</span>
          </div>
        )}
      </div>

      <div
        className={`mt-5 pt-1 grid gap-2.5 ${
          hasInsta ? 'grid-cols-2' : 'grid-cols-1'
        }`}
      >
        <a
          href={formatWhatsAppUrl(p.whats)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#169C46] hover:bg-[#12833A] text-white text-xs font-semibold px-4 py-2.5 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169C46] focus-visible:ring-offset-2"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        {hasInsta && p.insta && (
          <a
            href={formatInstagramUrl(p.insta)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#E2D4FE] hover:border-[#7C3AED] text-[#7C3AED] text-xs font-semibold px-4 py-2.5 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
          >
            <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Instagram</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('diretorio');
  const [searchTerm, setSearchTerm] = useState('');
  const [areaSelecionada, setAreaSelecionada] = useState('Todas');
  const filtersScrollRef = useRef<HTMLDivElement>(null);

  const areas = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const p of profissionais) {
      for (const a of p.area) {
        const clean = a.trim();
        if (clean && !seen.has(clean)) {
          seen.add(clean);
          list.push(clean);
        }
      }
    }
    return list;
  }, []);

  const filterOptions = useMemo(() => ['Todas', ...areas], [areas]);

  const filtradas = useMemo(() => {
    const termo = searchTerm.toLowerCase().trim();

    return profissionais.filter((p) => {
      const correspondeArea =
        areaSelecionada === 'Todas' ||
        p.area.some((a) => a.trim() === areaSelecionada);

      if (!correspondeArea) return false;
      if (!termo) return true;

      const texto = [
        p.nome,
        ...p.area,
        p.cidade ?? '',
        p.endereco ?? '',
        p.insta ?? '',
        p.whats,
      ]
        .join(' ')
        .toLowerCase();

      return texto.includes(termo);
    });
  }, [searchTerm, areaSelecionada]);

  const hasActiveFilters =
    searchTerm.trim().length > 0 || areaSelecionada !== 'Todas';

  function handleResetFilters() {
    setSearchTerm('');
    setAreaSelecionada('Todas');
  }

  function handleSelectTab(tab: ActiveTab) {
    setActiveTab(tab);
    const section = document.getElementById('conteudo-principal');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function scrollFilters(direction: 'left' | 'right') {
    const el = filtersScrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -260 : 260,
      behavior: 'smooth',
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E1B24]">
      <header className="sticky top-0 z-30 bg-white/92 backdrop-blur-md border-b border-[#ECE8F3]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#"
            onClick={() => setActiveTab('diretorio')}
            className="flex items-center gap-2.5 sm:gap-3 font-bold text-sm sm:text-lg tracking-tight text-[#1E1B24] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-full pr-1"
          >
            <BrandLogo size="sm" />
            <BrandWordmark />
          </a>

          <nav
            aria-label="Navegação principal"
            className="flex items-center gap-2 sm:gap-3 shrink-0"
          >
            <div className="hidden md:flex items-center gap-1.5 p-1 rounded-full bg-[#F6F2FF] border border-[#E8DFFC]">
              <button
                type="button"
                onClick={() => handleSelectTab('diretorio')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                  activeTab === 'diretorio'
                    ? 'bg-white text-[#1E1B24] shadow-[0_2px_8px_rgba(124,58,237,0.12)]'
                    : 'text-[#6B6575] hover:text-[#7C3AED]'
                }`}
              >
                Conecte-se
              </button>

              <button
                type="button"
                onClick={() => handleSelectTab('uber')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                  activeTab === 'uber'
                    ? 'bg-[#7C3AED] text-white shadow-[0_4px_14px_rgba(124,58,237,0.3)]'
                    : 'bg-[#C8F946] text-[#1A2E05] hover:bg-[#baf330]'
                }`}
              >
                <Car className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Uber de Confiança</span>
              </button>
            </div>

            <a
              href="#participar"
              className="inline-flex items-center justify-center rounded-full border border-[#E2DAF0] bg-white px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#1E1B24] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
            >
              Quer aparecer?
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="hero-aura relative overflow-hidden pt-10 sm:pt-14 pb-8 sm:pb-10 px-5 text-center">
          <div className="max-w-[1140px] mx-auto relative">
            <div className="hidden sm:block absolute top-[-44px] left-[4%] lg:left-[8%] opacity-85">
              <DiscoBallHanging variant="left" cordHeight={56} size={58} />
            </div>
            <div className="hidden sm:block absolute top-[-44px] right-[4%] lg:right-[8%] opacity-90">
              <DiscoBallHanging variant="right" cordHeight={84} size={72} />
            </div>

            <div className="max-w-[780px] mx-auto flex flex-col items-center relative z-10">
              <div className="mb-5">
                <BrandLogo
                  size="lg"
                  className="shadow-[0_14px_36px_rgba(124,58,237,0.18)] ring-4 ring-white/80"
                />
              </div>

              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/90 border border-[#E6DDF7] text-[#7C3AED] text-[11px] font-bold tracking-[0.14em] uppercase shadow-[0_2px_12px_rgba(124,58,237,0.06)] mb-5">
                <DiscoBallMiniIcon className="w-3.5 h-3.5 shrink-0" />
                <span>CONECTE-SE</span>
              </span>

            <h1 className="text-[34px] sm:text-[48px] lg:text-[56px] font-extrabold tracking-tight leading-[1.12] text-[#1E1B24] text-balance mb-4">
              <BrandWordmark hero />
            </h1>

            <p className="max-w-[600px] text-[15px] sm:text-[17px] leading-relaxed text-[#6B6575]">
              Meninas que se reúnem pra curtir juntas — e que também empreendem.
              Encontre uma profissional do grupo e fale direto com ela.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#C8F946] border border-[#B5EA32] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1A2E05] shadow-[0_3px_12px_rgba(180,234,50,0.28)]">
                <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong id="totalProfiles" className="font-bold tabular-nums">
                    {profissionais.length}
                  </strong>{' '}
                  profissionais
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-[#EFE8FF] border border-[#E2D4FE] px-4 py-2 text-xs sm:text-sm font-semibold text-[#4C1D95]">
                <span>
                  <strong id="totalAreas" className="font-bold tabular-nums">
                    {areas.length}
                  </strong>{' '}
                  áreas de atuação
                </span>
              </div>
            </div>

            <div
              className="mt-7 inline-flex md:hidden items-center gap-1.5 p-1.5 rounded-full bg-[#F6F2FF] border border-[#E8DFFC] shadow-xs"
              role="tablist"
              aria-label="Alternar visualização"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'diretorio'}
                onClick={() => setActiveTab('diretorio')}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'diretorio'
                    ? 'bg-white text-[#1E1B24] shadow-xs'
                    : 'text-[#6B6575]'
                }`}
              >
                Conecte-se
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'uber'}
                onClick={() => setActiveTab('uber')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'uber'
                    ? 'bg-[#7C3AED] text-white shadow-[0_4px_12px_rgba(124,58,237,0.28)]'
                    : 'bg-[#C8F946] text-[#1A2E05]'
                }`}
              >
                <Car className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Uber de Confiança</span>
              </button>
            </div>
          </div>
          </div>
        </section>

        <section id="conteudo-principal" className="pb-20 px-4 sm:px-6 scroll-mt-20">
          <div className="max-w-[1140px] mx-auto">
            {activeTab === 'uber' ? (
              <div className="max-w-[880px] mx-auto">
                <div className="rounded-[26px] border border-[#E2D4FE] bg-gradient-to-br from-[#F7F2FF] via-white to-[#F4FDE8] p-6 sm:p-8 shadow-[0_12px_36px_rgba(124,58,237,0.08)] mb-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8F946] border border-[#B5EA32] px-3.5 py-1 text-xs font-bold text-[#1A2E05] mb-3">
                        <ShieldCheck
                          className="w-3.5 h-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>ABA EM DESTAQUE</span>
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B24] tracking-tight mb-2">
                        Uber de Confiança
                      </h2>
                      <p className="text-sm sm:text-[15px] text-[#6B6575] max-w-xl leading-relaxed">
                        Motoristas de confiança recomendados pelo grupo com
                        atendimento em <strong>São Paulo e Regiões</strong>.
                        Chame direto no WhatsApp para combinar corridas e
                        horários.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab('diretorio')}
                      className="self-start sm:self-center inline-flex items-center justify-center rounded-full border border-[#E2D4FE] bg-white hover:border-[#7C3AED] text-[#7C3AED] text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Ver todas as áreas
                    </button>
                  </div>
                </div>

                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#7C7388] tabular-nums mb-5">
                  {UBER_CONFIANCA.length} motoristas de confiança
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {UBER_CONFIANCA.map((driver) => (
                    <article
                      key={driver.whats}
                      className="bg-white rounded-[22px] border border-[#E2D4FE] p-6 shadow-[0_8px_28px_rgba(124,58,237,0.06)] hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(124,58,237,0.12)] transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-3">
                          <h3 className="text-xl font-bold text-[#1E1B24]">
                            {driver.nome}
                          </h3>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#C8F946] border border-[#B5EA32] px-3 py-1 text-xs font-semibold text-[#1A2E05] whitespace-nowrap">
                            <Car className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Uber de Confiança</span>
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-medium text-[#6B6575] mb-2">
                          <MapPin
                            className="w-3.5 h-3.5 text-[#7C3AED] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{driver.cidade || 'São Paulo e Regiões'}</span>
                        </div>

                        <p className="text-xs font-semibold text-[#4C4359] tabular-nums">
                          WhatsApp: {formatPhoneDisplay(driver.whats)}
                        </p>
                      </div>

                      <div className="mt-6">
                        <a
                          href={formatWhatsAppUrl(driver.whats)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#169C46] hover:bg-[#12833A] text-white text-xs sm:text-sm font-semibold px-5 py-3 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#169C46] focus-visible:ring-offset-2"
                        >
                          <MessageCircle
                            className="w-4 h-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Falar pelo WhatsApp</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="max-w-[920px] mx-auto bg-white rounded-[24px] p-4 sm:p-5 border border-[#ECE8F3] shadow-[0_12px_36px_rgba(124,58,237,0.06)]">
                  <div className="flex items-center gap-3 rounded-xl border border-[#ECE8F3] bg-[#FCFBFE] px-4 py-2.5 focus-within:border-[#7C3AED] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#7C3AED]/10 transition-all">
                    <Search
                      className="w-4 h-4 text-[#8B8299] shrink-0"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      id="searchInput"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Buscar por nome, serviço ou cidade..."
                      aria-label="Buscar profissionais"
                      className="w-full bg-transparent border-none outline-none text-sm sm:text-[15px] text-[#1E1B24] placeholder:text-[#8B8299]"
                    />
                    {searchTerm.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSearchTerm('')}
                        aria-label="Limpar busca"
                        className="p-1 rounded-full text-[#8B8299] hover:text-[#1E1B24] hover:bg-[#F3EEFF] transition-colors shrink-0 cursor-pointer"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <div className="mt-3.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollFilters('left')}
                      aria-label="Rolar filtros para a esquerda"
                      className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E8DFFC] bg-[#FAF7FF] text-[#6B6575] hover:text-[#7C3AED] hover:border-[#7C3AED]/40 transition-colors shrink-0 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <div
                      ref={filtersScrollRef}
                      id="filters"
                      className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 flex-1"
                      role="group"
                      aria-label="Filtrar por área de atuação"
                    >
                      {filterOptions.map((area) => {
                        const isActive = area === areaSelecionada;
                        const isUberFilter = area === 'Uber de Confiança';
                        return (
                          <button
                            key={area}
                            type="button"
                            onClick={() => setAreaSelecionada(area)}
                            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                              isActive
                                ? 'bg-[#7C3AED] text-white border-[#7C3AED] shadow-[0_4px_12px_rgba(124,58,237,0.28)]'
                                : isUberFilter
                                  ? 'bg-[#C8F946] text-[#1A2E05] border-[#B5EA32] hover:bg-[#baf330]'
                                  : 'bg-[#F6F2FF] text-[#4C4359] border-[#E8DFFC] hover:border-[#7C3AED]/40 hover:text-[#7C3AED]'
                            }`}
                          >
                            {isUberFilter && (
                              <Car
                                className="w-3.5 h-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span>{area}</span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollFilters('right')}
                      aria-label="Rolar filtros para a direita"
                      className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#E8DFFC] bg-[#FAF7FF] text-[#6B6575] hover:text-[#7C3AED] hover:border-[#7C3AED]/40 transition-colors shrink-0 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-7 mb-5 flex items-center justify-between gap-4">
                  <p
                    id="resultsCount"
                    className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#7C7388] tabular-nums"
                  >
                    {filtradas.length} de {profissionais.length} perfis
                  </p>

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="text-xs font-semibold text-[#7C3AED] hover:text-[#6D28D9] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Limpar filtros
                    </button>
                  )}
                </div>

                <div
                  id="profiles"
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                  {filtradas.length === 0 ? (
                    <div className="col-span-full bg-white rounded-[22px] border border-[#ECE8F3] py-14 px-6 text-center shadow-[0_4px_20px_rgba(80,40,120,0.03)]">
                      <div className="w-12 h-12 rounded-full bg-[#F6F2FF] border border-[#E8DFFC] text-[#7C3AED] flex items-center justify-center mx-auto mb-4">
                        <Search className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-bold text-[#1E1B24] mb-1.5">
                        Ninguém encontrada
                      </h3>
                      <p className="text-sm text-[#6B6575] max-w-md mx-auto">
                        Tente outro nome, serviço ou cidade.
                      </p>
                      {hasActiveFilters && (
                        <button
                          type="button"
                          onClick={handleResetFilters}
                          className="mt-5 inline-flex items-center justify-center rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold px-5 py-2.5 transition-colors cursor-pointer"
                        >
                          Mostrar todas
                        </button>
                      )}
                    </div>
                  ) : (
                    filtradas.map((p, index) => (
                      <ProfileCard
                        key={`${p.nome}-${p.whats}-${index}`}
                        p={p}
                      />
                    ))
                  )}
                </div>
              </>
            )}
          </div>
        </section>

        <section
          id="participar"
          className="relative overflow-hidden bg-gradient-to-br from-[#F7F2FF] via-[#FDF6FB] to-[#F4FDE8] border-t border-[#ECE8F3] py-16 sm:py-20 px-5 text-center"
        >
          <div className="hidden md:block absolute top-0 right-[10%] opacity-75">
            <DiscoBallHanging variant="right" cordHeight={48} size={52} />
          </div>

          <div className="max-w-[680px] mx-auto relative z-10">
            <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-tight text-[#1E1B24] mb-3.5 text-balance">
              Quer aparecer aqui?
            </h2>

            <p className="text-[15px] sm:text-base text-[#6B6575] leading-relaxed max-w-[560px] mx-auto">
              A página é destinada às meninas que participam do grupo. Quer seu
              serviço no Conecte-se? Fale com uma das administradoras.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 mt-7">
              {ADMIN_CONTACTS.map((admin) => (
                <a
                  key={admin.name}
                  href={admin.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold px-6 py-3 shadow-[0_6px_18px_rgba(124,58,237,0.24)] transition-all hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
                >
                  <MessageCircle
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{admin.name}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-[#ECE8F3] py-9 px-5 text-center">
        <div className="max-w-[1140px] mx-auto flex flex-col items-center gap-2">
          <BrandLogo size="md" className="mb-1" />
          <p className="text-sm font-bold text-[#1E1B24]">
            <BrandWordmark />
          </p>
          <p className="text-xs text-[#6B6575]">
            Feito com carinho pelas meninas do grupo · © 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
