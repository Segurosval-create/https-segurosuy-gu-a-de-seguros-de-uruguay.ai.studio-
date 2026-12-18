import { useState, useEffect } from 'react';
import {
  X,
  PhoneCall,
  MessageCircle,
  Globe,
  ShieldCheck,
  ShieldAlert,
  Bookmark,
  Check,
  Clock,
  FileText,
  Sparkles,
  CarFront,
} from 'lucide-react';
import type { Insurer } from '../data/insurers';

interface InsurerWindowModalProps {
  insurer: Insurer | null;
  isSavedInsurer: boolean;
  onSaveAsMine: (id: string) => void;
  onClose: () => void;
  onJumpToEmergency: (insurerId: string) => void;
}

type ModalTab = 'polizas' | 'choque' | 'beneficios';

export default function InsurerWindowModal({
  insurer,
  isSavedInsurer,
  onSaveAsMine,
  onClose,
  onJumpToEmergency,
}: InsurerWindowModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('polizas');

  useEffect(() => {
    setActiveTab('polizas');
  }, [insurer?.id]);

  useEffect(() => {
    if (!insurer) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [insurer, onClose]);

  if (!insurer) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="insurer-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="px-5 py-4 sm:px-7 sm:py-5 border-b border-slate-200 flex items-start justify-between gap-4 bg-white">
          <div className="min-w-0 space-y-1">
            <div className="text-xs font-medium text-slate-500">
              {insurer.ownershipType} · {insurer.categories.join(' · ')}
            </div>
            <h2
              id="insurer-modal-title"
              className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
            >
              {insurer.name}
            </h2>
            <p className="text-sm text-slate-600">{insurer.tagline}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSaveAsMine(insurer.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isSavedInsurer
                  ? 'bg-blue-50 border-blue-200 text-blue-800'
                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
            >
              {isSavedInsurer ? (
                <>
                  <Check className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                  <span>Mi aseguradora</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Guardar como mía</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 flex items-center justify-center transition-colors"
              aria-label="Cerrar ventana"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Contact & Roadside Assistance Bar */}
        <div className="px-5 py-4 sm:px-7 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 text-sm">
            <div>
              <div className="text-xs text-slate-500">{insurer.roadsideLabel}</div>
              <div className="font-mono font-bold text-slate-900 tabular-nums mt-0.5">
                {insurer.roadsidePhone}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Atención al cliente</div>
              <div className="font-mono font-semibold text-slate-800 tabular-nums mt-0.5">
                {insurer.customerServicePhone}
                {insurer.internationalPhone ? ` · Ext: ${insurer.internationalPhone}` : ''}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Plazo denuncia de siniestro</div>
              <div className="text-xs font-medium text-slate-800 mt-0.5 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
                <span>{insurer.claimsReportWindow}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={`tel:${insurer.roadsideDial}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {insurer.hasRoadsideAssistance
                  ? 'Llamar Asistencia Carretera'
                  : 'Llamar a Siniestros'}
              </span>
            </a>

            {insurer.whatsapp && insurer.whatsappDigits && (
              <a
                href={`https://wa.me/${insurer.whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            )}

            <a
              href={insurer.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
              <span>Sitio oficial</span>
            </a>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 sm:px-7 pt-3 border-b border-slate-200 flex items-center gap-2 overflow-x-auto bg-white">
          <button
            type="button"
            onClick={() => setActiveTab('polizas')}
            className={`px-3.5 py-2.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'polizas'
                ? 'border-blue-700 text-blue-800'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Pólizas y qué cubren ({insurer.policies.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('choque')}
            className={`px-3.5 py-2.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'choque'
                ? 'border-blue-700 text-blue-800'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Qué hacer si chocás con {insurer.shortName}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('beneficios')}
            className={`px-3.5 py-2.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'beneficios'
                ? 'border-blue-700 text-blue-800'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Nuevas pólizas y beneficios
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 bg-white">
          {activeTab === 'polizas' && (
            <div className="space-y-5">
              {insurer.policies.map((policy) => (
                <article
                  key={policy.name}
                  className="p-5 rounded-xl border border-slate-200 bg-white space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <div>
                      <div className="text-xs font-medium text-blue-700">
                        {policy.tier}
                        {policy.isNew ? ' · Nueva cobertura' : ''}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mt-0.5">{policy.name}</h3>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">{policy.summary}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-slate-100">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                        <span>Qué te cubre esta póliza</span>
                      </div>
                      <ul className="space-y-1.5">
                        {policy.covers.map((item, idx) => (
                          <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                            <span aria-hidden="true" className="text-emerald-600 font-bold">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                        <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                        <span>Qué NO cubre / Exclusiones clave</span>
                      </div>
                      <ul className="space-y-1.5">
                        {policy.excludes.map((item, idx) => (
                          <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                            <span aria-hidden="true" className="text-slate-400">×</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-xs text-slate-700">
                    <strong className="text-slate-900">Deducible / Franquicia: </strong>
                    {policy.deductibleInfo}
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'choque' && (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-red-50/50 border border-red-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900">
                    ¿Estás en la ruta o en la calle ahora mismo?
                  </h3>
                  <p className="text-sm text-slate-600">
                    Abrí el Centro de Emergencia para ver tus coordenadas GPS exactas y marcar el checklist paso a paso.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onJumpToEmergency(insurer.id);
                    onClose();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <CarFront className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ir al Centro de Choque y GPS</span>
                </button>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900">
                  Procedimiento ante siniestros con {insurer.shortName}
                </h3>
                <ol className="space-y-3">
                  {insurer.crashInstructions.map((inst, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50/60"
                    >
                      <span className="font-mono text-xs font-bold text-blue-700 tabular-nums mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span className="text-sm text-slate-800">{inst}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-base font-bold text-slate-900">
                  <FileText className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
                  <h3>Documentación necesaria para presentar la denuncia</h3>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {insurer.requiredDocsForClaim.map((doc, idx) => (
                    <li
                      key={idx}
                      className="p-3 rounded-lg border border-slate-200 text-sm text-slate-700 flex items-start gap-2"
                    >
                      <span aria-hidden="true" className="text-blue-700 font-bold">•</span>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'beneficios' && (
            <div className="space-y-6">
              <div className="p-5 rounded-xl border border-blue-200 bg-blue-50/50 space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-blue-900">
                  <Sparkles className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                  <h3>Nuevas pólizas y servicios destacados</h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {insurer.newPoliciesHighlight}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900">
                  Beneficios incluidos para asegurados de {insurer.shortName}
                </h3>
                <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                  {insurer.benefits.map((benefit, idx) => (
                    <li key={idx} className="p-4 bg-white text-sm text-slate-700 flex items-start gap-3">
                      <span aria-hidden="true" className="text-emerald-600 font-bold">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
