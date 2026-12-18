import { useState, useMemo, useEffect } from 'react';
import {
  PhoneCall,
  Search,
  ChevronRight,
  Bookmark,
  Shield,
  ArrowUpRight,
  CarFront,
} from 'lucide-react';
import {
  INSURERS,
  type Insurer,
  type InsuranceCategory,
} from './data/insurers';
import EmergencyCrashCenter from './components/EmergencyCrashCenter';
import InsurerWindowModal from './components/InsurerWindowModal';
import CoverageAndDeductibleSection from './components/CoverageAndDeductibleSection';

const MY_INSURER_STORAGE_KEY = 'segurosuy_my_insurer_id_v1';

const CATEGORIES: Array<'Todas' | InsuranceCategory> = [
  'Todas',
  'Automóviles',
  'Hogar',
  'Vida y Salud',
  'Agro y Empresas',
];

export default function App() {
  const [savedInsurerId, setSavedInsurerId] = useState<string>(() => {
    try {
      return localStorage.getItem(MY_INSURER_STORAGE_KEY) || 'bse';
    } catch {
      return 'bse';
    }
  });

  const [emergencyInsurerId, setEmergencyInsurerId] = useState<string>(savedInsurerId);
  const [activeModalInsurer, setActiveModalInsurer] = useState<Insurer | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | InsuranceCategory>('Todas');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(MY_INSURER_STORAGE_KEY, savedInsurerId);
    } catch {
      // ignore storage failure
    }
  }, [savedInsurerId]);

  const handleSaveAsMine = (id: string) => {
    setSavedInsurerId(id);
    const ins = INSURERS.find((i) => i.id === id);
    if (ins?.hasRoadsideAssistance) {
      setEmergencyInsurerId(id);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToEmergency = (insurerId: string) => {
    const target = INSURERS.find((i) => i.id === insurerId);
    if (target?.hasRoadsideAssistance) {
      setEmergencyInsurerId(insurerId);
    }
    scrollToSection('asistencia-choque');
  };

  const filteredInsurers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INSURERS.filter((insurer) => {
      const matchesCategory =
        selectedCategory === 'Todas' || insurer.categories.includes(selectedCategory);
      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        insurer.name,
        insurer.shortName,
        insurer.tagline,
        ...insurer.categories,
        ...insurer.policies.map((p) => `${p.name} ${p.tier} ${p.summary}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [searchQuery, selectedCategory]);

  const savedInsurer = INSURERS.find((i) => i.id === savedInsurerId);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            SegurosUY
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#aseguradoras"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Aseguradoras
            </a>
            <a
              href="#coberturas"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Coberturas
            </a>
            <a
              href="#deducible"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Deducible
            </a>
            <a
              href="#novedades"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Novedades
            </a>
          </nav>

          {/* Zone 3: 1 primary emergency CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('asistencia-choque')}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Asistencia por choque</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-14">
        {/* Hero Split */}
        <section aria-labelledby="hero-title" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold text-blue-700">
              Uruguay · Mercado regulado por el BCU · 12 compañías activas
            </p>
            <h1
              id="hero-title"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-900 tracking-tight leading-[1.12] [text-wrap:balance]"
            >
              Todas las compañías de seguros de Uruguay y asistencia inmediata en un solo lugar
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Entrá a la ventana de cada aseguradora para ver sus pólizas, qué te cubre cada una, qué es el deducible, nuevas coberturas y cómo actuar paso a paso ante un choque con llamada directa a grúa.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('asistencia-choque')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <CarFront className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Emergencia: tuve un choque</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('aseguradoras')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Ver todas las aseguradoras</span>
                <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            {savedInsurer && (
              <div className="pt-2 text-xs text-slate-600 flex flex-wrap items-center gap-2">
                <span>Tu aseguradora guardada:</span>
                <button
                  type="button"
                  onClick={() => setActiveModalInsurer(savedInsurer)}
                  className="font-semibold text-blue-700 hover:underline"
                >
                  {savedInsurer.name}
                </button>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-slate-800">
                  Auxilio: {savedInsurer.roadsidePhone}
                </span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[240px] lg:min-h-[320px]">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/hero_uruguay_rambla_1797591257307.jpg"
                alt="Automóvil circulando por la Rambla de Montevideo, Uruguay al atardecer"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full min-h-[240px] bg-gradient-to-br from-slate-800 via-blue-950 to-slate-900 flex items-center justify-center p-6 text-white">
                <div className="text-center space-y-2">
                  <Shield className="w-10 h-10 mx-auto text-blue-300" aria-hidden="true" />
                  <p className="text-sm font-semibold">SegurosUY · Cobertura vial en todo el país</p>
                </div>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent text-white">
              <p className="text-xs font-medium text-slate-200">
                Montevideo y los 19 departamentos · Auxilio 24 horas
              </p>
              <p className="text-sm font-semibold mt-0.5">
                Coordenadas GPS listas para dictar a la grúa y denuncia paso a paso
              </p>
            </div>
          </div>
        </section>

        {/* Prominent Emergency Crash Assistance Feature */}
        <EmergencyCrashCenter
          selectedInsurerId={emergencyInsurerId}
          onSelectInsurerId={setEmergencyInsurerId}
          onOpenInsurerWindow={(ins) => setActiveModalInsurer(ins)}
        />

        {/* All Insurance Companies Directory ("Ventana con cada seguro") */}
        <section id="aseguradoras" aria-labelledby="aseguradoras-heading" className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-blue-700">
                Directorio completo de aseguradoras en Uruguay
              </p>
              <h2
                id="aseguradoras-heading"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
              >
                Elegí una compañía para abrir su ventana de pólizas y contacto
              </h2>
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-80 relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar compañía o póliza (ej. BSE, SOA)..."
                aria-label="Buscar compañía de seguros o póliza"
                className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>
          </div>

          {/* Category Filter Segmented Buttons */}
          <div
            role="group"
            aria-label="Filtrar por ramo de seguro"
            className="flex items-center gap-1.5 p-1 bg-slate-200/70 rounded-xl w-fit max-w-full overflow-x-auto"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Grid of Insurers */}
          {filteredInsurers.length === 0 ? (
            <div className="p-10 rounded-2xl bg-white border border-slate-200 text-center space-y-3">
              <p className="text-base font-semibold text-slate-900">
                No encontramos aseguradoras que coincidan con &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-sm text-slate-600">
                Probá buscando por otro nombre (BSE, Porto, Sancor, MAPFRE, SURA, HDI, SBI) o limpiá los filtros.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Todas');
                }}
                className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
              >
                Mostrar todas las compañías
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredInsurers.map((insurer) => {
                const isMine = insurer.id === savedInsurerId;
                return (
                  <article
                    key={insurer.id}
                    className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-colors flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-xs text-slate-500 font-medium">
                          {insurer.ownershipType}
                        </div>
                        {isMine && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 shrink-0">
                            <Bookmark className="w-3.5 h-3.5 fill-blue-700" aria-hidden="true" />
                            <span>Mi seguro</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                          {insurer.name}
                        </h3>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                          {insurer.tagline}
                        </p>
                      </div>

                      <div className="text-xs text-slate-500">
                        {insurer.categories.join(' · ')} · {insurer.policies.length} pólizas detalladas
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-500">{insurer.roadsideLabel}</span>
                        <span className="font-mono font-bold text-slate-900 tabular-nums">
                          {insurer.roadsidePhone}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveModalInsurer(insurer)}
                          className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                        >
                          <span>Abrir ventana</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </button>

                        <a
                          href={`tel:${insurer.roadsideDial}`}
                          title={`Llamar a ${insurer.shortName}: ${insurer.roadsidePhone}`}
                          aria-label={`Llamar a asistencia de ${insurer.shortName}`}
                          className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                        >
                          <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Auxilio</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Coverage Matrix, Deductible Simulator & New Policies */}
        <CoverageAndDeductibleSection />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="space-y-1">
            <div className="font-bold text-slate-900 text-sm">SegurosUY</div>
            <p>
              Guía informativa de aseguradoras habilitadas en la República Oriental del Uruguay (BCU). Verificá siempre las condiciones particulares de tu frente de póliza.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-slate-600 font-medium shrink-0">
            <a href="#asistencia-choque" className="hover:text-slate-900">
              Asistencia por choque
            </a>
            <a href="#aseguradoras" className="hover:text-slate-900">
              Aseguradoras
            </a>
            <a href="#coberturas" className="hover:text-slate-900">
              Coberturas
            </a>
            <a href="#deducible" className="hover:text-slate-900">
              Deducible
            </a>
          </div>
        </div>
      </footer>

      {/* Dedicated Insurer Window Modal */}
      <InsurerWindowModal
        insurer={activeModalInsurer}
        isSavedInsurer={activeModalInsurer?.id === savedInsurerId}
        onSaveAsMine={handleSaveAsMine}
        onClose={() => setActiveModalInsurer(null)}
        onJumpToEmergency={handleJumpToEmergency}
      />
    </div>
  );
}
