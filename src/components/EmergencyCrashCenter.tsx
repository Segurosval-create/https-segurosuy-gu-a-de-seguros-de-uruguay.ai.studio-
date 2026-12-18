import { useState, useEffect, useCallback } from 'react';
import {
  PhoneCall,
  MapPin,
  Copy,
  Check,
  RefreshCw,
  CheckSquare,
  Square,
  RotateCcw,
  AlertTriangle,
  MessageCircle,
  ExternalLink,
  Navigation,
} from 'lucide-react';
import {
  INSURERS,
  CRASH_CHECKLIST_STEPS,
  URUGUAY_EMERGENCY_NUMBERS,
  type Insurer,
} from '../data/insurers';

interface EmergencyCrashCenterProps {
  selectedInsurerId: string;
  onSelectInsurerId: (id: string) => void;
  onOpenInsurerWindow: (insurer: Insurer) => void;
  compactMode?: boolean;
}

interface GpsState {
  status: 'idle' | 'loading' | 'ready' | 'denied' | 'unavailable' | 'error';
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
  updatedAt: string | null;
  errorMessage: string | null;
}

const CHECKLIST_STORAGE_KEY = 'segurosuy_crash_checklist_v1';

export default function EmergencyCrashCenter({
  selectedInsurerId,
  onSelectInsurerId,
  onOpenInsurerWindow,
}: EmergencyCrashCenterProps) {
  const roadsideInsurers = INSURERS.filter((ins) => ins.hasRoadsideAssistance);
  const activeInsurer =
    roadsideInsurers.find((ins) => ins.id === selectedInsurerId) ?? roadsideInsurers[0];

  const [gps, setGps] = useState<GpsState>({
    status: 'idle',
    latitude: null,
    longitude: null,
    accuracy: null,
    updatedAt: null,
    errorMessage: null,
  });

  const [copiedCoords, setCopiedCoords] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const fetchLocation = useCallback(() => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setGps({
        status: 'unavailable',
        latitude: null,
        longitude: null,
        accuracy: null,
        updatedAt: null,
        errorMessage: 'Este navegador no admite geolocalización GPS.',
      });
      return;
    }

    setGps((prev) => ({
      ...prev,
      status: 'loading',
      errorMessage: null,
    }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('es-UY', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        setGps({
          status: 'ready',
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: Math.round(position.coords.accuracy),
          updatedAt: timeStr,
          errorMessage: null,
        });
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          setGps({
            status: 'denied',
            latitude: null,
            longitude: null,
            accuracy: null,
            updatedAt: null,
            errorMessage:
              'Permiso de ubicación denegado. Habilitá el GPS del navegador para dictar tus coordenadas exactas.',
          });
        } else {
          setGps({
            status: 'error',
            latitude: null,
            longitude: null,
            accuracy: null,
            updatedAt: null,
            errorMessage:
              'No se pudo obtener la señal GPS. Intentá nuevamente o indicá esquina / mojón de ruta.',
          });
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 15000,
      }
    );
  }, []);

  useEffect(() => {
    fetchLocation();
  }, [fetchLocation]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(completedSteps));
    } catch {
      // ignore storage errors
    }
  }, [completedSteps]);

  const toggleStep = (stepId: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId],
    }));
  };

  const resetChecklist = () => {
    setCompletedSteps({});
  };

  const handleCopyCoordinates = async () => {
    if (gps.latitude === null || gps.longitude === null) return;
    const text = `Mi ubicación GPS actual: Latitud ${gps.latitude.toFixed(6)}, Longitud ${gps.longitude.toFixed(6)} (https://maps.google.com/?q=${gps.latitude.toFixed(6)},${gps.longitude.toFixed(6)})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCoords(true);
      setTimeout(() => setCopiedCoords(false), 2200);
    } catch {
      // fallback ignored
    }
  };

  const completedCount = CRASH_CHECKLIST_STEPS.filter((s) => completedSteps[s.id]).length;

  return (
    <section
      id="asistencia-choque"
      aria-labelledby="emergency-center-title"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
    >
      {/* Top Emergency Header Bar */}
      <div className="bg-red-600 text-white px-5 py-4 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-red-100">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Centro de Asistencia Inmediata por Choque · Uruguay 24 hs</span>
          </div>
          <h2 id="emergency-center-title" className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            ¿Tuviste un choque? Llamá al auxilio y seguí estos pasos
          </h2>
        </div>

        {/* National Emergency Quick Dials */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {URUGUAY_EMERGENCY_NUMBERS.slice(0, 3).map((em) => (
            <a
              key={em.number}
              href={`tel:${em.dial}`}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-lg bg-red-700 hover:bg-red-800 border border-red-500/60 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              title={em.note}
            >
              <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{em.label}:</span>
              <span className="font-mono font-bold tabular-nums">{em.number}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Main Two-Column Emergency Action + GPS + Checklist */}
      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* Left Column: One-Tap Roadside Call + Live GPS Coordinates */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* 1. One-Tap Roadside Assistance Dialer */}
          <div className="p-5 rounded-xl border border-red-200 bg-red-50/40 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="emergency-insurer-select"
                className="text-sm font-semibold text-slate-900"
              >
                Tu compañía aseguradora
              </label>
              <button
                type="button"
                onClick={() => onOpenInsurerWindow(activeInsurer)}
                className="text-xs font-medium text-blue-700 hover:underline whitespace-nowrap shrink-0"
              >
                Ver pólizas de {activeInsurer.shortName}
              </button>
            </div>

            <select
              id="emergency-insurer-select"
              value={activeInsurer.id}
              onChange={(e) => onSelectInsurerId(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
            >
              {roadsideInsurers.map((ins) => (
                <option key={ins.id} value={ins.id}>
                  {ins.shortName} — {ins.roadsidePhone}
                </option>
              ))}
            </select>

            <div className="pt-1 space-y-1">
              <p className="text-xs text-slate-600">{activeInsurer.roadsideLabel}</p>
              <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums tracking-tight">
                {activeInsurer.roadsidePhone}
              </p>
            </div>

            {/* Primary One-Tap Call Button */}
            <a
              href={`tel:${activeInsurer.roadsideDial}`}
              className="w-full min-h-[52px] px-5 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold text-base flex items-center justify-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-600"
            >
              <PhoneCall className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="truncate">Llamar a Asistencia en Carretera ({activeInsurer.shortName})</span>
            </a>

            {/* Optional WhatsApp / International secondary action */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-600">
              {activeInsurer.whatsapp && activeInsurer.whatsappDigits ? (
                <a
                  href={`https://wa.me/${activeInsurer.whatsappDigits}?text=${encodeURIComponent(
                    `Hola, tuve un siniestro/choque con mi póliza de ${activeInsurer.shortName}. ${
                      gps.latitude !== null && gps.longitude !== null
                        ? `Mi ubicación GPS es: ${gps.latitude.toFixed(6)}, ${gps.longitude.toFixed(6)}`
                        : 'Necesito asistencia en carretera.'
                    }`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-emerald-700 hover:text-emerald-800 hover:underline py-1"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Siniestros: {activeInsurer.whatsapp}</span>
                </a>
              ) : (
                <span>Atención al cliente: <strong className="font-mono tabular-nums">{activeInsurer.customerServicePhone}</strong></span>
              )}

              {activeInsurer.internationalPhone && (
                <a
                  href={`tel:${activeInsurer.internationalPhone.replace(/[^+\d]/g, '')}`}
                  className="hover:underline text-slate-600 font-mono tabular-nums"
                >
                  Exterior: {activeInsurer.internationalPhone}
                </a>
              )}
            </div>
          </div>

          {/* 2. Clear Live GPS Coordinates Display */}
          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <MapPin className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                  <h3>Tus coordenadas GPS para el operador</h3>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Dictale estos números exactos a la operadora de la grúa o envialos por WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={fetchLocation}
                disabled={gps.status === 'loading'}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-xs font-medium text-slate-700 transition-colors shrink-0 disabled:opacity-60"
                aria-label="Actualizar ubicación GPS"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${gps.status === 'loading' ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Actualizar</span>
              </button>
            </div>

            {gps.status === 'loading' && (
              <div className="p-4 rounded-lg bg-white border border-slate-200 text-sm text-slate-600 flex items-center gap-2.5">
                <Navigation className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                <span>Obteniendo tu ubicación GPS precisa...</span>
              </div>
            )}

            {gps.status === 'ready' && gps.latitude !== null && gps.longitude !== null && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-lg bg-white border border-slate-200">
                    <div className="text-xs text-slate-500 font-medium">Latitud</div>
                    <div className="font-mono text-lg sm:text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                      {gps.latitude.toFixed(6)}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-lg bg-white border border-slate-200">
                    <div className="text-xs text-slate-500 font-medium">Longitud</div>
                    <div className="font-mono text-lg sm:text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                      {gps.longitude.toFixed(6)}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span className="font-mono tabular-nums">
                    Precisión: ±{gps.accuracy ?? 0} m · Hora: {gps.updatedAt}
                  </span>
                  <a
                    href={`https://maps.google.com/?q=${gps.latitude.toFixed(6)},${gps.longitude.toFixed(6)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-700 font-medium hover:underline"
                  >
                    <span>Ver en mapa</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCoordinates}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  {copiedCoords ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      <span>Coordenadas copiadas al portapapeles</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copiar coordenadas y enlace para WhatsApp</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {(gps.status === 'denied' || gps.status === 'unavailable' || gps.status === 'error') && (
              <div className="p-4 rounded-lg bg-white border border-amber-200 space-y-2.5">
                <p className="text-sm font-medium text-amber-900">{gps.errorMessage}</p>
                <p className="text-xs text-slate-600">
                  Si estás en ruta, buscá el número de ruta y el mojón kilométrico más cercano (ej. &ldquo;Ruta 8, Km 42&rdquo;) o la esquina exacta en ciudad.
                </p>
                <button
                  type="button"
                  onClick={fetchLocation}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-semibold text-amber-900 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reintentar permiso GPS</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Interactive Step-by-Step Post-Crash Checklist */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Qué hacer paso a paso inmediatamente después de un choque
              </h3>
              <p className="text-sm text-slate-600">
                Marcá cada paso a medida que lo completás para no olvidar ningún dato clave en el lugar.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-sm font-semibold text-slate-800 tabular-nums">
                {completedCount} / {CRASH_CHECKLIST_STEPS.length} listos
              </span>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={resetChecklist}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reiniciar</span>
                </button>
              )}
            </div>
          </div>

          <ol className="divide-y divide-slate-200 mt-2">
            {CRASH_CHECKLIST_STEPS.map((step) => {
              const checked = !!completedSteps[step.id];
              return (
                <li key={step.id} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => toggleStep(step.id)}
                    aria-pressed={checked}
                    className={`w-full text-left flex items-start gap-3.5 p-2.5 -mx-2.5 rounded-xl transition-colors ${
                      checked ? 'bg-slate-50/90' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0 text-slate-700">
                      {checked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400" aria-hidden="true" />
                      )}
                    </span>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-mono text-xs font-bold text-slate-500 tabular-nums">
                          {step.stepNumber}.
                        </span>
                        <span
                          className={`text-sm sm:text-base font-semibold ${
                            checked ? 'line-through text-slate-500' : 'text-slate-900'
                          }`}
                        >
                          {step.title}
                        </span>
                        {step.critical && !checked && (
                          <span className="text-xs font-semibold text-red-700">
                            · Prioritario
                          </span>
                        )}
                      </div>

                      <p className={`text-sm leading-relaxed ${checked ? 'text-slate-400' : 'text-slate-600'}`}>
                        {step.description}
                      </p>

                      {!checked && step.details.length > 0 && (
                        <ul className="pt-1 space-y-1">
                          {step.details.map((detail, idx) => (
                            <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                              <span aria-hidden="true" className="text-slate-400 select-none">•</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
