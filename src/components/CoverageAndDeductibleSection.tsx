import { useState } from 'react';
import { Calculator, ShieldCheck, Sparkles, Info, Check, Minus } from 'lucide-react';
import { POLICY_TIERS, NEW_POLICY_TRENDS } from '../data/insurers';

function formatUYU(amount: number): string {
  return new Intl.NumberFormat('es-UY', {
    style: 'currency',
    currency: 'UYU',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function CoverageAndDeductibleSection() {
  const [repairCost, setRepairCost] = useState<number>(85000);
  const [deductibleAmount, setDeductibleAmount] = useState<number>(18000);
  const [faultScenario, setFaultScenario] = useState<'propio' | 'tercero'>('propio');

  const userPays =
    faultScenario === 'tercero' ? 0 : Math.min(Math.max(0, repairCost), Math.max(0, deductibleAmount));
  const insurerPays =
    faultScenario === 'tercero'
      ? Math.max(0, repairCost)
      : Math.max(0, repairCost - userPays);

  const userSharePercent =
    repairCost > 0 ? Math.round((userPays / repairCost) * 100) : 0;

  return (
    <div className="space-y-16">
      {/* Section 1: Qué te cubre cada póliza (Comparison Matrix) */}
      <section id="coberturas" aria-labelledby="coberturas-heading" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold text-blue-700">
            Guía clara para conductores y usuarios en Uruguay
          </p>
          <h2
            id="coberturas-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
          >
            Qué te cubre cada tipo de póliza
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            En Uruguay la ley exige únicamente el SOA, pero el SOA no arregla tu auto ni cubre daños materiales a terceros. Compará qué cubre exactamente cada categoría antes de contratar o renovar.
          </p>
        </div>

        {/* Summary Cards for the 4 Policy Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {POLICY_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="p-5 rounded-xl bg-white border border-slate-200 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="text-xs font-medium text-slate-500">
                  {tier.mandatoryInUruguay ? 'Obligatorio por ley · ' : ''}
                  Deducible: {tier.deductibleApplies}
                </div>
                <h3 className="text-lg font-bold text-slate-900">{tier.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{tier.shortDescription}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 text-xs text-slate-700">
                <strong className="text-slate-900">Ideal para: </strong>
                {tier.idealFor}
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Comparison Table */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="py-3.5 px-4 text-xs font-bold text-slate-700 w-[22%]">
                    Cobertura evaluada
                  </th>
                  {POLICY_TIERS.map((tier) => (
                    <th key={tier.id} className="py-3.5 px-4 text-xs font-bold text-slate-900">
                      {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {[
                  { key: 'lesionesTerceros', label: 'Lesiones a terceros (personas)' },
                  { key: 'danosBienesTerceros', label: 'Daños a autos/bienes de terceros' },
                  { key: 'hurtoTotalParcial', label: 'Hurto total y parcial' },
                  { key: 'incendio', label: 'Incendio total y parcial' },
                  { key: 'danosPropiosChoque', label: 'Daños a tu auto si vos chocás' },
                  { key: 'cristalesGranizo', label: 'Cristales y granizo' },
                  { key: 'auxilioMecanico', label: 'Auxilio mecánico y grúa 24 hs' },
                  { key: 'mercosur', label: 'Validez Mercosur (Carta Verde)' },
                ].map((row) => (
                  <tr key={row.key} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4 font-medium text-slate-900">{row.label}</td>
                    {POLICY_TIERS.map((tier) => {
                      const val =
                        tier.coverageMatrix[row.key as keyof typeof tier.coverageMatrix];
                      const isNo =
                        val.startsWith('No') || val.startsWith('Solo territorio');
                      return (
                        <td
                          key={tier.id}
                          className={`py-3 px-4 ${
                            isNo ? 'text-slate-400' : 'text-slate-800 font-medium'
                          }`}
                        >
                          <span className="inline-flex items-center gap-1.5">
                            {isNo ? (
                              <Minus className="w-3.5 h-3.5 text-slate-300 shrink-0" aria-hidden="true" />
                            ) : (
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                            )}
                            <span>{val}</span>
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 2: Qué es el deducible y simulador interactivo */}
      <section id="deducible" aria-labelledby="deducible-heading" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold text-blue-700">
            Concepto clave de tu póliza explicado simple
          </p>
          <h2
            id="deducible-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
          >
            ¿Qué es el deducible (franquicia) y cuándo lo pagás?
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            El <strong>deducible</strong> es el monto fijo (o porcentaje del valor del vehículo) que asumís vos de tu bolsillo cuando arreglás tu propio auto en una póliza Todo Riesgo. La aseguradora paga todo lo que supere ese monto.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Simulator */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-slate-200 space-y-6">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Calculator className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
              <h3>Simulador práctico de deducible</h3>
            </div>

            <div className="space-y-4">
              {/* Scenario toggle */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-700 block">
                  ¿Cómo fue el choque?
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setFaultScenario('propio')}
                    className={`px-3.5 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold transition-colors ${
                      faultScenario === 'propio'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Choque propio / responsable vos / sin tercero identificado
                  </button>
                  <button
                    type="button"
                    onClick={() => setFaultScenario('tercero')}
                    className={`px-3.5 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold transition-colors ${
                      faultScenario === 'tercero'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Te chocó un tercero culpable con seguro vigente
                  </button>
                </div>
              </div>

              {/* Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="repair-cost-input"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Costo estimado del arreglo (UYU)
                  </label>
                  <input
                    id="repair-cost-input"
                    type="number"
                    min={0}
                    step={1000}
                    value={repairCost}
                    onChange={(e) => setRepairCost(Number(e.target.value) || 0)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 font-mono text-base font-semibold text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="deductible-input"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Deducible de tu póliza (UYU)
                  </label>
                  <input
                    id="deductible-input"
                    type="number"
                    min={0}
                    step={1000}
                    disabled={faultScenario === 'tercero'}
                    value={deductibleAmount}
                    onChange={(e) => setDeductibleAmount(Number(e.target.value) || 0)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 font-mono text-base font-semibold text-slate-900 tabular-nums disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>
            </div>

            {/* Result Breakdown */}
            <div className="pt-4 border-t border-slate-200 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-medium text-slate-600">Pagás vos de deducible</div>
                  <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-1">
                    {formatUYU(userPays)}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200">
                  <div className="text-xs font-medium text-blue-800">
                    {faultScenario === 'tercero'
                      ? 'Cubre el seguro del tercero culpable'
                      : 'Cubre tu aseguradora'}
                  </div>
                  <div className="font-mono text-2xl font-bold text-blue-900 tabular-nums mt-1">
                    {formatUYU(insurerPays)}
                  </div>
                </div>
              </div>

              {/* Visual Bar */}
              <div className="space-y-1.5">
                <div className="h-3 w-full rounded-full bg-blue-600 overflow-hidden">
                  <div
                    className="h-full bg-slate-900 transition-all duration-200"
                    style={{ width: `${userSharePercent}%` }}
                  />
                </div>
                <p className="text-xs text-slate-600">
                  {faultScenario === 'tercero'
                    ? 'Cuando la responsabilidad es del otro conductor y tiene seguro vigente, no pagás deducible (o tu compañía te lo reintegra tras el reclamo al tercero).'
                    : repairCost <= deductibleAmount
                    ? 'Como el arreglo es menor o igual a tu deducible, no conviene activar el reclamo por daños propios porque lo pagás íntegro.'
                    : `Vos abonás los primeros ${formatUYU(userPays)} en el taller y la compañía abona los restantes ${formatUYU(insurerPays)}.`}
                </p>
              </div>
            </div>
          </div>

          {/* 3 Rules of Thumb on Deductibles */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-base font-bold text-slate-900">
                <Info className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
                <h3>3 cosas que tenés que saber</h3>
              </div>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="pb-3.5 border-b border-slate-100 space-y-1">
                  <div className="font-semibold text-slate-900">
                    1. A mayor deducible, cuota mensual más barata
                  </div>
                  <p className="text-slate-600">
                    Elegir un deducible alto baja bastante el precio anual de la póliza, pero asumís arreglos pequeños de tu bolsillo.
                  </p>
                </div>

                <div className="pb-3.5 border-b border-slate-100 space-y-1">
                  <div className="font-semibold text-slate-900">
                    2. No aplica en Responsabilidad Civil ni pérdida total
                  </div>
                  <p className="text-slate-600">
                    Si dañás otro auto, tu seguro paga al tercero sin cobrarte deducible. En hurto total o destrucción total, la mayoría de las pólizas uruguayas tampoco descuentan deducible.
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="font-semibold text-slate-900">
                    3. Existe la opción &ldquo;Sin Deducible&rdquo; (Cero Deducible)
                  </div>
                  <p className="text-slate-600">
                    Compañías como MAPFRE o planes superiores del BSE ofrecen modalidades donde no pagás nada ante un arreglo propio, a cambio de una prima anual más alta.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Consejo práctico: antes de aceptar un presupuesto, consultá si tu póliza tiene talleres preferenciales que reducen o bonifican parte del deducible.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Nuevas pólizas y beneficios */}
      <section id="novedades" aria-labelledby="novedades-heading" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold text-blue-700">
            Innovaciones y servicios incluidos en el mercado uruguayo
          </p>
          <h2
            id="novedades-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
          >
            Nuevas pólizas y beneficios para aprovechar
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Además del seguro tradicional de chapa y terceros, las aseguradoras de Uruguay sumaron coberturas digitales, movilidad eléctrica y asistencias gratuitas en el día a día.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {NEW_POLICY_TRENDS.map((trend) => (
            <article
              key={trend.id}
              className="p-6 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-blue-700">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{trend.category}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{trend.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{trend.summary}</p>
                <ul className="space-y-1.5 pt-1">
                  {trend.benefits.map((b, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                      <span aria-hidden="true" className="text-emerald-600 font-bold">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                <strong className="text-slate-700">Disponible en: </strong>
                {trend.availableAt}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
