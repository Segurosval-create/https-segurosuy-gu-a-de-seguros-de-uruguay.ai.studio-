export type InsuranceCategory = 'Automóviles' | 'Hogar' | 'Vida y Salud' | 'Agro y Empresas';

export interface PolicyDetail {
  name: string;
  tier: string;
  summary: string;
  covers: string[];
  excludes: string[];
  deductibleInfo: string;
  isNew?: boolean;
}

export interface Insurer {
  id: string;
  shortName: string;
  name: string;
  tagline: string;
  ownershipType: string;
  categories: InsuranceCategory[];
  hasRoadsideAssistance: boolean;
  roadsidePhone: string;
  roadsideDial: string;
  roadsideLabel: string;
  customerServicePhone: string;
  whatsapp?: string;
  whatsappDigits?: string;
  internationalPhone?: string;
  website: string;
  claimsReportWindow: string;
  accentHex: string;
  policies: PolicyDetail[];
  benefits: string[];
  newPoliciesHighlight: string;
  crashInstructions: string[];
  requiredDocsForClaim: string[];
}

export interface PolicyTierComparison {
  id: string;
  name: string;
  shortDescription: string;
  idealFor: string;
  mandatoryInUruguay?: boolean;
  deductibleApplies: string;
  coverageMatrix: {
    lesionesTerceros: string;
    danosBienesTerceros: string;
    hurtoTotalParcial: string;
    incendio: string;
    danosPropiosChoque: string;
    cristalesGranizo: string;
    auxilioMecanico: string;
    mercosur: string;
  };
}

export interface CrashChecklistStep {
  id: string;
  stepNumber: string;
  title: string;
  critical?: boolean;
  description: string;
  details: string[];
}

export interface NewPolicyTrend {
  id: string;
  title: string;
  category: string;
  summary: string;
  benefits: string[];
  availableAt: string;
}

export const URUGUAY_EMERGENCY_NUMBERS = [
  { label: 'Emergencia Nacional', number: '911', dial: '911', note: 'Policía, bomberos y coordinación de emergencia' },
  { label: 'Emergencia Médica (SAME)', number: '104', dial: '104', note: 'Ambulancia ante lesionados en vía pública' },
  { label: 'Policía Caminera', number: '108', dial: '108', note: 'Siniestros en rutas nacionales del Uruguay' },
  { label: 'Tránsito Montevideo', number: '1950 4000', dial: '19504000', note: 'Inspectores en Montevideo (opción siniestros)' },
];

export const INSURERS: Insurer[] = [
  {
    id: 'bse',
    shortName: 'BSE',
    name: 'Banco de Seguros del Estado',
    tagline: 'Aseguradora estatal líder en Uruguay con cobertura nacional en todos los ramos.',
    ownershipType: 'Pública estatal · Regulada por BCU',
    categories: ['Automóviles', 'Hogar', 'Vida y Salud', 'Agro y Empresas'],
    hasRoadsideAssistance: true,
    roadsidePhone: '*1994 / 0800 1994',
    roadsideDial: '*1994',
    roadsideLabel: 'Auxilio mecánico y denuncias 24 hs',
    customerServicePhone: '1998',
    whatsapp: '092 199 800',
    whatsappDigits: '59892199800',
    internationalPhone: '+598 2614 1555',
    website: 'https://www.bse.com.uy',
    claimsReportWindow: 'Hasta 5 días hábiles (inmediato en auxilio)',
    accentHex: '#0F4C81',
    policies: [
      {
        name: 'SOA — Seguro Obligatorio de Automóviles',
        tier: 'Obligatorio Ley 18.412',
        summary: 'Cobertura exigida por ley para circular en todo el territorio uruguayo ante lesiones o fallecimiento de terceros.',
        covers: [
          'Lesiones personales y fallecimiento de terceros no transportados y ocupantes (según topes legales en UI)',
          'Gastos médicos de emergencia derivados del siniestro',
        ],
        excludes: [
          'Daños materiales al propio vehículo o al vehículo de terceros',
          'Hurto o incendio del automóvil',
        ],
        deductibleInfo: 'No aplica deducible para la cobertura legal de lesiones a terceros.',
      },
      {
        name: 'Triple (Responsabilidad Civil + Hurto + Incendio)',
        tier: 'Terceros Completo',
        summary: 'Protección intermedia muy elegida en Uruguay para vehículos usados o urbanos.',
        covers: [
          'Responsabilidad civil por daños materiales y lesiones a terceros (incluye SOA)',
          'Hurto total o parcial del vehículo y accesorios declarados',
          'Incendio total o parcial y daños por rayo o explosión',
          'Auxilio mecánico y remolque 24 hs en Uruguay y países limítrofes',
        ],
        excludes: [
          'Daños propios en chapa/mecánica por choque o vuelco causado por el asegurado',
          'Conducción bajo efectos del alcohol o sin libreta vigente',
        ],
        deductibleInfo: 'Sin deducible en Responsabilidad Civil; puede aplicar franquicia en rotura de cristales según plan.',
      },
      {
        name: 'Global / Todo Riesgo BSE',
        tier: 'Cobertura Total',
        summary: 'Cobertura integral para vehículos 0 km y particulares frente a choque, vuelco, hurto, incendio y granizo.',
        covers: [
          'Daños totales o parciales al propio vehículo por choque, vuelco o desbarrancamiento',
          'Hurto, incendio, granizo, inundación y rotura de cristales y cerraduras',
          'Responsabilidad Civil ampliada en Uruguay y Mercosur (Carta Verde)',
          'Asistencia en ruta 24 hs, cambio de neumático, carga de batería y envío de combustible',
        ],
        excludes: [
          'Desgaste mecánico normal o fallas eléctricas sin origen en siniestro',
          'Participación en competencias o uso no declarado (ej. remise/app sin endoso)',
        ],
        deductibleInfo: 'Opciones con deducible fijo/porcentual (ej. 4%, 6% o monto fijo en UI/UYU) o Modalidad Global Plus sin deducible en determinados supuestos.',
      },
      {
        name: 'BSE Hogar y Movilidad Urbana',
        tier: 'Hogar y Nuevas Coberturas',
        summary: 'Protege vivienda habitual o de veraneo, electrodomésticos y bicicletas o monopatines eléctricos.',
        covers: [
          'Incendio, hurto de contenido, daños por agua y rotura de cristales',
          'Asistencia domiciliaria 24 hs: sanitaria, cerrajería y electricidad de urgencia',
          'Cobertura específica para bicicletas y movilidad eléctrica urbana en vía pública',
        ],
        excludes: [
          'Hurto sin violencia cuando la vivienda queda sin medidas mínimas de cierre',
        ],
        deductibleInfo: 'Franquicia baja en daños eléctricos o equipos portátiles.',
        isNew: true,
      },
    ],
    benefits: [
      'Red de talleres propios y convenios en los 19 departamentos del país',
      'Descuento por no siniestralidad acumulable año a año (bonificación BSE)',
      'Asistencia al vehículo en Argentina, Brasil, Paraguay y Chile según plan',
      'Gestión ágil de denuncias desde la app MiBSE y WhatsApp oficial',
    ],
    newPoliciesHighlight: 'Pólizas digitales autogestionables desde MiBSE, cobertura ampliada para vehículos eléctricos/híbridos (incluyendo cable y cargador doméstico) y seguros específicos para bicicletas y monopatines.',
    crashInstructions: [
      'Detener el vehículo en lugar seguro, encender balizas y verificar si hay lesionados.',
      'Llamar al *1994 (desde celular) o 0800 1994 para solicitar auxilio mecánico o registrar el siniestro.',
      'Fotografiar las dos libretas (conducir y propiedad), cédula y patente de todos los vehículos involucrados.',
      'Completar la denuncia administrativa mediante MiBSE, web bse.com.uy o sucursal dentro de las 48–72 hs.',
    ],
    requiredDocsForClaim: [
      'Cédula de identidad y libreta de conducir vigente del conductor',
      'Libreta de propiedad del vehículo (DIV)',
      'Fotos de los daños y del lugar del choque',
      'Parte policial (obligatorio si hubo lesionados, fuga o alcoholemia)',
    ],
  },
  {
    id: 'porto',
    shortName: 'Porto Seguro',
    name: 'Porto Seguro Uruguay',
    tagline: 'Especialista privada en automotores y hogar con centro propio de atención rápida de siniestros.',
    ownershipType: 'Privada internacional · Regulada por BCU',
    categories: ['Automóviles', 'Hogar', 'Agro y Empresas'],
    hasRoadsideAssistance: true,
    roadsidePhone: '2487 8616 / *76786',
    roadsideDial: '24878616',
    roadsideLabel: 'Porto Servicios Auxilio 24 hs',
    customerServicePhone: '2487 8616',
    whatsapp: '099 248 616',
    whatsappDigits: '59899248616',
    internationalPhone: '+598 2487 8616',
    website: 'https://www.portoseguro.com.uy',
    claimsReportWindow: 'Dentro de las 48 a 72 horas posteriores al hecho',
    accentHex: '#0072CE',
    policies: [
      {
        name: 'Porto Auto Total (Todo Riesgo)',
        tier: 'Cobertura Total',
        summary: 'Cobertura completa contra choque, vuelco, hurto, incendio y fenómenos climáticos.',
        covers: [
          'Daños propios totales y parciales por accidente, granizo e inundación',
          'Hurto total/parcial e incendio',
          'Responsabilidad civil frente a terceros en Uruguay y Mercosur',
          'Auxilio mecánico 24 hs en todo el país, cerrajería automotriz y reemplazo de neumático',
        ],
        excludes: [
          'Daños mecánicos por mantenimiento deficiente o circular por zonas inundadas deliberadamente',
          'Conductor sin libreta habilitante o con espirometría positiva',
        ],
        deductibleInfo: 'Planes con deducible configurable (estándar o reducido) y exoneración en caso de pérdida total o si un tercero culpable asume la responsabilidad.',
      },
      {
        name: 'Porto Terceros Completo (RC + Hurto + Incendio)',
        tier: 'Terceros Completo',
        summary: 'Combina protección legal frente a terceros con respaldo frente a robo e incendio.',
        covers: [
          'Responsabilidad Civil por daños materiales y personales (incluye SOA)',
          'Hurto total e incendio total o parcial',
          'Rotura de parabrisas y lunetas (según condiciones de póliza)',
          'Servicio de grúa y asistencia ligera 24 horas',
        ],
        excludes: [
          'Daños por choque en tu propio vehículo cuando la responsabilidad es tuya',
        ],
        deductibleInfo: 'Sin deducible para Responsabilidad Civil; deducible reducido en cristales si corresponde.',
      },
      {
        name: 'Porto Auto Eléctrico / Híbrido',
        tier: 'Nueva Movilidad',
        summary: 'Póliza diseñada para vehículos eléctricos e híbridos con cobertura de batería y cargador.',
        covers: [
          'Cobertura integral del vehículo incluyendo paquete de baterías de alto voltaje ante siniestro',
          'Daños o hurto de cable de carga y wallbox domiciliario declarado',
          'Traslado en grúa especializada hasta punto de carga cercano si te quedás sin autonomía',
        ],
        excludes: [
          'Degradación natural de la batería por uso o antigüedad',
        ],
        deductibleInfo: 'Deducible equivalente al plan Todo Riesgo elegido.',
        isNew: true,
      },
      {
        name: 'Porto Hogar & Garantía de Alquiler',
        tier: 'Hogar y Servicios',
        summary: 'Seguro residencial con asistencia domiciliaria de emergencia y solución de garantía de alquiler.',
        covers: [
          'Incendio, hurto, daños eléctricos y rotura de vidrios',
          'Plomería, electricidad, cerrajería y vidriería de urgencia las 24 hs',
        ],
        excludes: [
          'Filtraciones preexistentes o desgaste por humedad crónica',
        ],
        deductibleInfo: 'Sin deducible en asistencias domiciliarias de emergencia dentro del tope anual.',
      },
    ],
    benefits: [
      'Centro de Atención Rápida (CAR) en Montevideo y Punta del Este para peritaje inmediato',
      'Auto sustituto disponible en planes Todo Riesgo seleccionados',
      'Descuento en red de talleres, gomerías y servicios asociados con Tarjeta/App Porto',
      'Beneficios de cerrajería domiciliaria y asistencia para mascotas en planes integrales',
    ],
    newPoliciesHighlight: 'Nuevos planes específicos para autos eléctricos e híbridos (incluye traslado a cargador), asistencia en ruta sin costo extra desde celular (*PORTO / *76786) y gestión 100% digital de siniestros.',
    crashInstructions: [
      'Asegurá la zona con balizas y verificá el estado físico de todas las personas.',
      'Llamá a Porto Servicios al 2487 8616 o *76786 (sin costo desde Antel) para pedir grúa o asesoramiento inmediato.',
      'Sacá fotos claras de los daños, patentes y documentación del otro conductor.',
      'Presentá la denuncia por WhatsApp (099 248 616) o web y coordiná inspección en el CAR.',
    ],
    requiredDocsForClaim: [
      'Libreta de conducir y documento de identidad vigentes',
      'Libreta de propiedad del automóvil',
      'Datos completos del tercero y registro fotográfico del choque',
      'Denuncia policial si hubo lesionados o desacuerdo grave',
    ],
  },
  {
    id: 'sancor',
    shortName: 'Sancor Seguros',
    name: 'Sancor Seguros Uruguay',
    tagline: 'Aseguradora regional de fuerte presencia en autos, agro, accidentes personales y salud.',
    ownershipType: 'Grupo cooperativo regional · Regulada por BCU',
    categories: ['Automóviles', 'Hogar', 'Vida y Salud', 'Agro y Empresas'],
    hasRoadsideAssistance: true,
    roadsidePhone: '0800 8500',
    roadsideDial: '08008500',
    roadsideLabel: 'Asistencia mecánica y siniestros 24 hs',
    customerServicePhone: '2624 0000',
    whatsapp: '092 850 000',
    whatsappDigits: '59892850000',
    internationalPhone: '+598 2628 0444',
    website: 'https://www.sancorseguros.com.uy',
    claimsReportWindow: 'Dentro de las 72 horas hábiles del siniestro',
    accentHex: '#E11D48',
    policies: [
      {
        name: 'Auto Max / Todo Riesgo Sancor',
        tier: 'Cobertura Total',
        summary: 'Cobertura integral con foco en asistencia rápida en rutas del interior y Mercosur.',
        covers: [
          'Daños propios totales y parciales por choque, vuelco y fenómenos climáticos (granizo/inundación)',
          'Hurto total y parcial + incendio total y parcial',
          'Reposición a 0 km durante el primer año (según condiciones del plan)',
          'Asistencia en carretera 24 hs con amplio kilometraje de remolque',
        ],
        excludes: [
          'Uso comercial no declarado o conducción sin habilitación legal',
        ],
        deductibleInfo: 'Variedad de franquicias fijas o porcentuales; opción de cobertura con deducible reducido en talleres homologados.',
      },
      {
        name: 'Terceros Completo Sancor',
        tier: 'Terceros Completo',
        summary: 'Equilibrio de costo y respaldo ante robo, incendio y responsabilidad frente a terceros.',
        covers: [
          'Responsabilidad Civil amplia y SOA obligatorio',
          'Hurto total e incendio del vehículo',
          'Rotura de cristales laterales, parabrisas y luneta (según tope)',
          'Auxilio mecánico y traslado 24 hs',
        ],
        excludes: [
          'Reparación de chapa propia por choque cuando la culpa es del asegurado',
        ],
        deductibleInfo: 'Sin deducible en RC; puede existir copago fijo en cristales según versión.',
      },
      {
        name: 'Seguro Agrícola y Maquinaria Rural',
        tier: 'Agro y Empresas',
        summary: 'Pólizas líderes en el interior del país para cultivos, maquinaria agrícola y ganado.',
        covers: [
          'Granizo, vientos fuertes y heladas en cultivos extensivos',
          'Maquinaria agrícola autopropulsada ante vuelco, incendio y robo',
        ],
        excludes: [
          'Sequía prolongada salvo contratación de endoso paramétrico específico',
        ],
        deductibleInfo: 'Deducible porcentual sobre suma asegurada por hectárea o equipo.',
      },
      {
        name: 'Sancor Salud & Vida Segura',
        tier: 'Vida y Salud',
        summary: 'Protección familiar con indemnización por intervenciones quirúrgicas, enfermedades graves o fallecimiento.',
        covers: [
          'Capital por fallecimiento o invalidez total y permanente',
          'Renta diaria por internación y cobertura ante diagnósticos críticos',
        ],
        excludes: [
          'Preexistencias no declaradas en la solicitud inicial',
        ],
        deductibleInfo: 'Sin deducible monetario; aplica período de carencia inicial según plan.',
        isNew: true,
      },
    ],
    benefits: [
      'Excelente cobertura logística en todo el interior del Uruguay (Rutas 1, 2, 3, 5, 8 y 9)',
      'Descuentos por contratación combinada Auto + Hogar',
      'Asistencia al viajero incluida en extensión Mercosur',
      'App móvil para seguimiento en tiempo real del auxilio y estado de reparación',
    ],
    newPoliciesHighlight: 'Nuevos módulos de telemedicina familiar incluidos en pólizas de Vida/Hogar, cobertura ampliada de granizo sin franquicia adicional en planes Auto Max y autogestión digital.',
    crashInstructions: [
      'Encendé balizas, colocá el triángulo de seguridad y corroborá que no haya heridos.',
      'Comunicate sin costo al 0800 8500 (24 hs) para solicitar grúa o asesoramiento.',
      'Recopilá nombre, cédula, libreta, matrícula y aseguradora de la otra parte.',
      'Ingresá la denuncia mediante la app/web de Sancor o tu corredor dentro de las 72 horas.',
    ],
    requiredDocsForClaim: [
      'Cédula de identidad y libreta de conducir',
      'Libreta de propiedad del vehículo',
      'Datos del tercero y fotografías del lugar e impactos',
      'Constancia policial en caso de robo, incendio o lesionados',
    ],
  },
  {
    id: 'sura',
    shortName: 'Seguros SURA',
    name: 'Seguros SURA Uruguay',
    tagline: 'Soluciones de movilidad, hogar y empresas con foco en prevención y autogestión digital.',
    ownershipType: 'Privada multinacional · Regulada por BCU',
    categories: ['Automóviles', 'Hogar', 'Vida y Salud', 'Agro y Empresas'],
    hasRoadsideAssistance: true,
    roadsidePhone: '0800 8120',
    roadsideDial: '08008120',
    roadsideLabel: 'Siniestros y asistencia en ruta 24 hs',
    customerServicePhone: '2902 2222',
    whatsapp: '093 670 000',
    whatsappDigits: '59893670000',
    internationalPhone: '+598 2605 9020',
    website: 'https://www.segurossura.com.uy',
    claimsReportWindow: 'Inmediato en asistencia; hasta 72 hs para denuncia formal',
    accentHex: '#0033A0',
    policies: [
      {
        name: 'Plan Auto Global (Todo Riesgo)',
        tier: 'Cobertura Total',
        summary: 'Cobertura integral para vehículos particulares con amplia red de talleres preferenciales.',
        covers: [
          'Daños parciales y totales al propio vehículo por choque o vuelco',
          'Hurto total/parcial, incendio y eventos climáticos (granizo, viento, inundación)',
          'Responsabilidad Civil en Uruguay y Carta Verde Mercosur',
          'Auxilio mecánico 24 hs, remolque, cerrajería y asistencia legal primaria',
        ],
        excludes: [
          'Daños por carga mal estibada o conducción en estado de ebriedad',
        ],
        deductibleInfo: 'Opciones de deducible fijo o porcentual; beneficios de reducción si reparás en red de talleres SURA.',
      },
      {
        name: 'Plan Auto Clásico (Hurto, Incendio y RC)',
        tier: 'Terceros Completo',
        summary: 'Protección robusta contra robo, fuego y daños causados a terceros.',
        covers: [
          'Responsabilidad Civil (lesiones y bienes materiales de terceros + SOA)',
          'Hurto total e incendio total o parcial',
          'Cristales y cerraduras (según límites de póliza)',
          'Auxilio mecánico 24 horas en todo el país',
        ],
        excludes: [
          'Daños propios en carrocería tras colisión con responsabilidad propia',
        ],
        deductibleInfo: 'No aplica deducible en Responsabilidad Civil.',
      },
      {
        name: 'Plan Movilidad por Kilómetro / Eco-Movilidad',
        tier: 'Nueva Póliza Digital',
        summary: 'Alternativa flexible pensada para quienes usan poco el auto o combinan bicicleta y monopatín.',
        covers: [
          'Tarifa optimizada según perfil de uso urbano y baja exposición vial',
          'Cobertura para vehículos híbridos/eléctricos y dispositivos de movilidad personal',
        ],
        excludes: [
          'Uso profesional de transporte de pasajeros sin declaración previa',
        ],
        deductibleInfo: 'Deducible ajustable al contratar.',
        isNew: true,
      },
    ],
    benefits: [
      'Asistencia por WhatsApp (093 670 000) con envío directo de ubicación',
      'Conductor profesional de reemplazo / traslado sanitario en caso de siniestro',
      'Talleres homologados con garantía escrita de reparación',
      'Descuentos por buen historial y pagos con débito automático',
    ],
    newPoliciesHighlight: 'Seguros de movilidad sustentable (autos eléctricos y movilidad urbana), denuncia express por WhatsApp con seguimiento de grúa en vivo y coberturas digitales para hogares conectados.',
    crashInstructions: [
      'Ponete en lugar seguro, encendé balizas y comprobá que nadie requiera atención médica urgente.',
      'Llamá al 0800 8120 o escribí al WhatsApp 093 670 000 para activar asistencia.',
      'Intercambiá datos y sacá fotos de las chapas, daños, libreta y escena del siniestro.',
      'Cargá el siniestro en el portal/WhatsApp de SURA dentro de las 72 horas.',
    ],
    requiredDocsForClaim: [
      'Cédula y libreta de conducir',
      'Libreta de propiedad del vehículo',
      'Datos y fotos del tercero involucrado',
      'Denuncia policial en caso de robo o heridos',
    ],
  },
  {
    id: 'mapfre',
    shortName: 'MAPFRE',
    name: 'MAPFRE Uruguay Seguros',
    tagline: 'Aseguradora global con amplia red de oficinas en Uruguay y soluciones Todo Riesgo y Viajes.',
    ownershipType: 'Privada multinacional · Regulada por BCU',
    categories: ['Automóviles', 'Hogar', 'Vida y Salud', 'Agro y Empresas'],
    hasRoadsideAssistance: true,
    roadsidePhone: '0800 7424',
    roadsideDial: '08007424',
    roadsideLabel: 'Asistencia mecánica y siniestros 24 hs',
    customerServicePhone: '2915 5555',
    whatsapp: '092 727 242',
    whatsappDigits: '59892727242',
    internationalPhone: '+598 2916 9245',
    website: 'https://www.mapfre.com.uy',
    claimsReportWindow: 'Hasta 72 horas posteriores al siniestro',
    accentHex: '#C8102E',
    policies: [
      {
        name: 'Póliza Todo Riesgo MAPFRE (Con o Sin Deducible)',
        tier: 'Cobertura Total',
        summary: 'Máxima cobertura vehicular con posibilidad de contratar modalidad Cero Deducible.',
        covers: [
          'Daños propios totales y parciales, choque, vuelco, granizo y cristales',
          'Hurto total o parcial e incendio',
          'Responsabilidad Civil extendida en Uruguay y países del Mercosur',
          'Asistencia en viaje y auxilio mecánico 24 hs desde el km 0',
        ],
        excludes: [
          'Daños causados intencionalmente o bajo efectos de alcohol/estupefacientes',
        ],
        deductibleInfo: 'Disponible con deducible fijo/porcentual o en variante Sin Deducible (prima superior, cero gasto propio ante arreglo).',
      },
      {
        name: 'Terceros Completo MAPFRE',
        tier: 'Terceros Completo',
        summary: 'Cobertura frente a terceros combinada con hurto, incendio y cristales.',
        covers: [
          'Responsabilidad Civil y SOA obligatorio',
          'Hurto e incendio total y parcial',
          'Asistencia en carretera 24 horas',
        ],
        excludes: [
          'Daños de carrocería propia por colisión con culpa del asegurado',
        ],
        deductibleInfo: 'Sin deducible en RC; condiciones específicas en cristales.',
      },
      {
        name: 'MAPFRE Asistencia en Viaje y Salud Internacional',
        tier: 'Viajes y Salud',
        summary: 'Cobertura médica en el exterior, equipaje y cancelación de vuelos.',
        covers: [
          'Asistencia médica internacional de urgencia y medicamentos',
          'Pérdida de equipaje, demoras y repatriación sanitaria',
        ],
        excludes: [
          'Deportes extremos salvo endoso específico',
        ],
        deductibleInfo: 'Sin deducible en emergencias médicas dentro del tope contratado.',
        isNew: true,
      },
    ],
    benefits: [
      'Opción real de póliza Todo Riesgo Sin Deducible',
      'Asistencia en carretera por WhatsApp (092 727 242) y teléfono gratuito 0800 7424',
      'Red mundial de asistencia al viajero integrada',
      'Club MAPFRE con descuentos en combustible, mantenimiento y neumáticos',
    ],
    newPoliciesHighlight: 'Nuevos packs Todo Riesgo Sin Deducible para vehículos de hasta 5 años, asistencia en carretera vía WhatsApp con geolocalización y seguros de viaje multidestino.',
    crashInstructions: [
      'Detenete seguro, prendé balizas y priorizá la atención médica si hay lesionados (911 / 104).',
      'Llamá al 0800 7424 o escribí por WhatsApp al 092 727 242 para pedir grúa y registrar el caso.',
      'Tomá fotos de ambos vehículos, patentes y documentación del otro conductor.',
      'Formalizá la denuncia dentro de las 72 horas a través de tu corredor, web o sucursal MAPFRE.',
    ],
    requiredDocsForClaim: [
      'Cédula de identidad y libreta de conducir vigente',
      'Libreta de propiedad del vehículo',
      'Fotos del choque y datos del tercero',
      'Parte policial si corresponde (lesionados, hurto, tercero fugado)',
    ],
  },
  {
    id: 'hdi',
    shortName: 'HDI Seguros',
    name: 'HDI Seguros Uruguay',
    tagline: 'Especialista de origen alemán en seguros patrimoniales, automotores, flotas y comercio.',
    ownershipType: 'Privada internacional · Regulada por BCU',
    categories: ['Automóviles', 'Hogar', 'Agro y Empresas'],
    hasRoadsideAssistance: true,
    roadsidePhone: '0800 2777',
    roadsideDial: '08002777',
    roadsideLabel: 'Siniestros y auxilio mecánico 24 hs',
    customerServicePhone: '2908 8434',
    website: 'https://www.hdiseguros.com.uy',
    claimsReportWindow: 'Dentro de las 72 horas del siniestro',
    accentHex: '#15803D',
    policies: [
      {
        name: 'HDI Auto Total (Todo Riesgo)',
        tier: 'Cobertura Total',
        summary: 'Cobertura integral para automóviles y SUV particulares con atención personalizada.',
        covers: [
          'Choque, vuelco, incendio, hurto total/parcial y daños climáticos',
          'Responsabilidad Civil y Carta Verde Mercosur',
          'Rotura de cristales y cerraduras',
          'Auxilio mecánico y remolque 24 hs en todo Uruguay',
        ],
        excludes: [
          'Desgaste mecánico o circulación por caminos no habilitados / playas',
        ],
        deductibleInfo: 'Deducible fijo o porcentual definido al emitir la póliza.',
      },
      {
        name: 'HDI Terceros Completo + Cristales',
        tier: 'Terceros Completo',
        summary: 'Protección eficiente contra robo, incendio y reclamos de terceros.',
        covers: [
          'Responsabilidad Civil + SOA',
          'Hurto total e incendio total/parcial',
          'Cobertura de parabrisas y cristales laterales',
        ],
        excludes: [
          'Daños propios en chapa/pintura por colisión propia',
        ],
        deductibleInfo: 'Sin deducible en Responsabilidad Civil.',
      },
      {
        name: 'HDI Comercio, Transporte y Flotas',
        tier: 'Empresas',
        summary: 'Soluciones a medida para pymes, transporte de mercadería y flotas comerciales.',
        covers: [
          'Flotas utilitarias, mercadería en tránsito y responsabilidad civil comercial',
        ],
        excludes: [
          'Mercadería no declarada o sin embalaje reglamentario',
        ],
        deductibleInfo: 'Deducibles configurables según volumen de flota.',
      },
    ],
    benefits: [
      'Línea gratuita dedicada 0800 2777 las 24 horas para auxilio y siniestros',
      'Fuerte enfoque en asesoramiento mediante corredores profesionales en todo el país',
      'Cobertura extendida en países limítrofes incluida en planes completos',
    ],
    newPoliciesHighlight: 'Nuevas coberturas modulares para vehículos utilitarios eléctricos, flotas comerciales pymes y agilización de peritajes fotográficos remotos.',
    crashInstructions: [
      'Asegurá el perímetro con balizas y verificá que no haya heridos.',
      'Llamá al 0800 2777 (24 horas) para solicitar auxilio en carretera o abrir el siniestro.',
      'Documentá con fotos claras los daños, la esquina o km de ruta y los documentos del otro conductor.',
      'Enviá la denuncia y fotos a través de tu corredor o canales oficiales de HDI en hasta 72 hs.',
    ],
    requiredDocsForClaim: [
      'Cédula y libreta de conducir vigente',
      'Libreta de propiedad del auto',
      'Fotos del siniestro y datos de terceros/testigos',
    ],
  },
  {
    id: 'sbi',
    shortName: 'SBI Seguros',
    name: 'SBI Seguros Uruguay',
    tagline: 'Aseguradora ágil con fuerte enfoque digital, emisión rápida y atención express por WhatsApp.',
    ownershipType: 'Privada · Regulada por BCU',
    categories: ['Automóviles', 'Hogar', 'Agro y Empresas'],
    hasRoadsideAssistance: true,
    roadsidePhone: '0800 0724 / 2900 0330',
    roadsideDial: '08000724',
    roadsideLabel: 'Siniestros y auxilio 24 hs',
    customerServicePhone: '2900 0330',
    whatsapp: '094 724 724',
    whatsappDigits: '59894724724',
    website: 'https://www.sbi.uy',
    claimsReportWindow: 'Notificación express inmediata; formalización dentro de 72 hs',
    accentHex: '#4F46E5',
    policies: [
      {
        name: 'SBI Auto Todo Riesgo',
        tier: 'Cobertura Total',
        summary: 'Póliza integral con gestión 100% digital y asistencia rápida por WhatsApp.',
        covers: [
          'Daños propios totales y parciales, hurto, incendio, granizo y cristales',
          'Responsabilidad Civil y Carta Verde Mercosur',
          'Auxilio mecánico 24 hs, remolque, batería y cambio de cubierta',
        ],
        excludes: [
          'Conducción sin libreta o bajo efectos de alcohol/drogas',
        ],
        deductibleInfo: 'Opciones flexibles de deducible bajo, medio o estándar para ajustar el valor de la cuota.',
      },
      {
        name: 'SBI Terceros Completo',
        tier: 'Terceros Completo',
        summary: 'Cobertura frente a terceros, hurto e incendio con contratación simplificada.',
        covers: [
          'Responsabilidad Civil + SOA',
          'Hurto total e incendio',
          'Asistencia en ruta 24 horas',
        ],
        excludes: [
          'Reparación de daños propios por colisión cuando sos responsable',
        ],
        deductibleInfo: 'Sin deducible en RC.',
      },
      {
        name: 'SBI Caución y Garantía de Alquiler / Hogar',
        tier: 'Nuevas Soluciones',
        summary: 'Seguros de caución comercial, garantía de alquiler digital y protección del hogar.',
        covers: [
          'Garantía digital de arrendamiento sin depósito inmovilizado',
          'Protección contra incendio, hurto y asistencia domiciliaria',
        ],
        excludes: [
          'Daños por mantenimiento estructural diferido',
        ],
        deductibleInfo: 'Sin deducible en asistencias domiciliarias básicas.',
        isNew: true,
      },
    ],
    benefits: [
      'Chatbot y notificación express de choques por WhatsApp (094 724 724)',
      'Emisión y renovación ágil sin papeleos presenciales',
      'Cobertura en Mercosur y asistencia mecánica 24 hs en todo Uruguay',
    ],
    newPoliciesHighlight: 'Notificación express de siniestros por WhatsApp en menos de 3 minutos, inspección digital por fotos desde el celular y garantías digitales de alquiler.',
    crashInstructions: [
      'Detenete con balizas encendidas y priorizá si alguien requiere atención médica (911/104).',
      'Llamá al 0800 0724 (o 2900 0330) para asistencia en carretera, o iniciá notificación express al WhatsApp 094 724 724.',
      'Tomá fotos de ambos vehículos, matrícula y documentos del otro conductor.',
      'Completá los datos en el flujo digital dentro de las 72 horas.',
    ],
    requiredDocsForClaim: [
      'Libreta de conducir y cédula de identidad',
      'Libreta de propiedad del vehículo',
      'Fotos del siniestro y datos del tercero',
    ],
  },
  {
    id: 'berkley',
    shortName: 'Berkley',
    name: 'Berkley International Seguros',
    tagline: 'Especialista en vehículos de alta gama, riesgos comerciales, ingeniería y responsabilidad profesional.',
    ownershipType: 'Privada internacional · Regulada por BCU',
    categories: ['Automóviles', 'Hogar', 'Agro y Empresas'],
    hasRoadsideAssistance: true,
    roadsidePhone: '0800 8542',
    roadsideDial: '08008542',
    roadsideLabel: 'Asistencia mecánica y siniestros 24 hs',
    customerServicePhone: '2628 2375',
    website: 'https://www.berkley.com.uy',
    claimsReportWindow: 'Hasta 72 horas hábiles posteriores al evento',
    accentHex: '#0F766E',
    policies: [
      {
        name: 'Berkley Auto Premium / Todo Riesgo',
        tier: 'Cobertura Total',
        summary: 'Póliza orientada a vehículos 0 km, SUV y alta gama con repuestos originales.',
        covers: [
          'Daños propios totales y parciales, robo, incendio, granizo y cristales sin límite bajo en planes superiores',
          'Reposición a nuevo / valor pactado según categoría',
          'Responsabilidad Civil ampliada en Uruguay y Mercosur',
          'Auxilio mecánico preferencial 24 hs',
        ],
        excludes: [
          'Modificaciones mecánicas de competición no declaradas',
        ],
        deductibleInfo: 'Deducible fijo o porcentual; posibilidad de optar por deducible reducido.',
      },
      {
        name: 'Berkley Terceros Completo',
        tier: 'Terceros Completo',
        summary: 'Cobertura frente a terceros, hurto e incendio para vehículos particulares.',
        covers: [
          'Responsabilidad Civil + SOA',
          'Hurto total e incendio total/parcial',
          'Asistencia en ruta 24 horas',
        ],
        excludes: [
          'Daños propios por choque con responsabilidad propia',
        ],
        deductibleInfo: 'Sin deducible en Responsabilidad Civil.',
      },
      {
        name: 'Responsabilidad Civil Profesional & Empresas',
        tier: 'Empresas y Profesionales',
        summary: 'Cobertura de mala praxis, directores (D&O), consorcios y riesgos operativos.',
        covers: [
          'Reclamos de terceros por ejercicio profesional o actividad comercial',
          'Gastos de defensa legal y peritajes',
        ],
        excludes: [
          'Actos dolosos o multas administrativas no asegurables',
        ],
        deductibleInfo: 'Franquicia por reclamo estipulada en póliza.',
        isNew: true,
      },
    ],
    benefits: [
      'Red de talleres especializados para marcas premium y vehículos híbridos/eléctricos',
      'Atención personalizada junto a productores asesores de seguros',
      'Asistencia en carretera 24 hs al 0800 8542 en todo el país',
    ],
    newPoliciesHighlight: 'Nuevos planes orientados a SUV híbridas y eléctricas con talleres oficiales de marca y coberturas de ciberriesgos y responsabilidad profesional.',
    crashInstructions: [
      'Colocá balizas y asegurate de que no existan lesionados que necesiten 911/104.',
      'Llamá al 0800 8542 las 24 horas para asistencia mecánica o grúa.',
      'Sacá fotos de todos los ángulos, patente y libreta de propiedad y conducir del otro vehículo.',
      'Realizá la denuncia formal dentro de las 72 hs con tu asesor o canales Berkley.',
    ],
    requiredDocsForClaim: [
      'Libreta de conducir y cédula',
      'Libreta de propiedad del automóvil',
      'Fotos del lugar y datos completos del tercero',
    ],
  },
  {
    id: 'surco',
    shortName: 'SURCO',
    name: 'SURCO Seguros',
    tagline: 'Cooperativa uruguaya con fuerte arraigo en seguros de vida, hogar, agro y automotores.',
    ownershipType: 'Cooperativa nacional · Regulada por BCU',
    categories: ['Automóviles', 'Hogar', 'Vida y Salud', 'Agro y Empresas'],
    hasRoadsideAssistance: true,
    roadsidePhone: '0800 1320 / 2904 0650',
    roadsideDial: '08001320',
    roadsideLabel: 'Siniestros y auxilio automotor 24 hs',
    customerServicePhone: '2900 7872',
    internationalPhone: '+598 2915 9671',
    website: 'https://www.surco.com.uy',
    claimsReportWindow: 'Dentro de las 72 horas posteriores al siniestro',
    accentHex: '#B45309',
    policies: [
      {
        name: 'SURCO Automóvil Todo Riesgo',
        tier: 'Cobertura Total',
        summary: 'Cobertura completa con atención cercana en Montevideo y en el interior del país.',
        covers: [
          'Daños propios por choque/vuelco, hurto, incendio y fenómenos meteorológicos',
          'Responsabilidad Civil y Carta Verde Mercosur',
          'Auxilio mecánico y traslado en grúa 24 hs',
        ],
        excludes: [
          'Uso en carreras o conducción sin habilitación vigente',
        ],
        deductibleInfo: 'Deducible accesible adaptado al valor del vehículo.',
      },
      {
        name: 'SURCO Triple / Terceros Completo',
        tier: 'Terceros Completo',
        summary: 'Respaldo frente a terceros más robo e incendio para autos y camionetas.',
        covers: [
          'Responsabilidad Civil + SOA',
          'Hurto e incendio total y parcial',
          'Auxilio mecánico 24 hs',
        ],
        excludes: [
          'Daños en chapa propia por accidente propio',
        ],
        deductibleInfo: 'Sin deducible en RC.',
      },
      {
        name: 'SURCO Vida Colectivo y Microseguros',
        tier: 'Vida y Protección Familiar',
        summary: 'Seguros de vida accesibles, sepelio y protección para cooperativas y familias.',
        covers: [
          'Fallecimiento por cualquier causa, invalidez y asistencia familiar',
          'Coberturas para créditos, cooperativas de vivienda y trabajadores independientes',
        ],
        excludes: [
          'Reticencia u omisión grave en declaración de salud',
        ],
        deductibleInfo: 'Sin deducible.',
        isNew: true,
      },
    ],
    benefits: [
      'Aseguradora cooperativa uruguaya con trato directo y cercanía en todo el interior',
      'Fuerte presencia en cooperativas de vivienda, gremios y productores rurales',
      'Asistencia 24 hs en ruta sin costo llamando al 0800 1320',
    ],
    newPoliciesHighlight: 'Nuevos microseguros familiares y planes combinados para socios de cooperativas de ahorro, vivienda y agro.',
    crashInstructions: [
      'Frená en zona segura, encendé balizas y comprobá el estado de los ocupantes.',
      'Llamá al 0800 1320 (o 2904 0650) para solicitar grúa y asesoramiento.',
      'Intercambiá datos y fotografiá los daños y documentos del otro conductor.',
      'Presentá la denuncia dentro de las 72 horas a través de surco.com.uy o tu corredor.',
    ],
    requiredDocsForClaim: [
      'Cédula y libreta de conducir',
      'Libreta de propiedad del vehículo',
      'Datos y fotos del siniestro',
    ],
  },
  {
    id: 'sancristobal',
    shortName: 'San Cristóbal',
    name: 'San Cristóbal Seguros',
    tagline: 'Aseguradora regional especializada en automotores, comercio, hogar y agro.',
    ownershipType: 'Privada regional · Regulada por BCU',
    categories: ['Automóviles', 'Hogar', 'Agro y Empresas'],
    hasRoadsideAssistance: true,
    roadsidePhone: '0800 8831',
    roadsideDial: '08008831',
    roadsideLabel: 'Auxilio mecánico y siniestros 24 hs',
    customerServicePhone: '2628 8300',
    whatsapp: '098 029 999',
    whatsappDigits: '59898029999',
    website: 'https://www.sancristobal.com.uy',
    claimsReportWindow: 'Hasta 72 horas desde ocurrido el accidente',
    accentHex: '#2563EB',
    policies: [
      {
        name: 'Auto Mega / Todo Riesgo San Cristóbal',
        tier: 'Cobertura Total',
        summary: 'Protección total contra choque, vuelco, granizo, hurto e incendio con múltiples franquicias.',
        covers: [
          'Daños propios totales y parciales, granizo, cristales y cerraduras',
          'Hurto total/parcial e incendio',
          'Responsabilidad Civil y Carta Verde Mercosur',
          'Auxilio mecánico 24 hs y remolque',
        ],
        excludes: [
          'Conducción sin libreta o en estado de ebriedad',
        ],
        deductibleInfo: 'Permite elegir franquicia fija o porcentual según preferencia de cuota.',
      },
      {
        name: 'Terceros Completo San Cristóbal',
        tier: 'Terceros Completo',
        summary: 'Cobertura equilibrada con robo, incendio, cristales y terceros.',
        covers: [
          'Responsabilidad Civil + SOA',
          'Hurto total e incendio',
          'Rotura de parabrisas y luneta (según versión)',
          'Auxilio mecánico 24 hs',
        ],
        excludes: [
          'Chapa propia tras colisión con culpa propia',
        ],
        deductibleInfo: 'Sin deducible en RC.',
      },
    ],
    benefits: [
      'Asistencia y autogestión por WhatsApp (098 029 999, opción 4)',
      'Red de talleres con inspección digital rápida',
      'Cobertura en Argentina, Brasil, Paraguay y Chile incluida en planes completos',
    ],
    newPoliciesHighlight: 'Autogestión de siniestros por WhatsApp y cobertura extendida de granizo y cristales sin trámites presenciales.',
    crashInstructions: [
      'Detenete con balizas, colocá el triángulo y confirmá que no haya lesionados.',
      'Llamá al 0800 8831 o escribí al WhatsApp 098 029 999 para auxilio en carretera.',
      'Tomá fotos de patentes, daños y libretas de ambos vehículos.',
      'Hacé la denuncia dentro de las 72 horas por WhatsApp, web o corredor.',
    ],
    requiredDocsForClaim: [
      'Cédula y libreta de conducir',
      'Libreta de propiedad del vehículo',
      'Datos del tercero y fotografías',
    ],
  },
  {
    id: 'zurich',
    shortName: 'Zurich Santander',
    name: 'Zurich Santander Seguros Uruguay',
    tagline: 'Seguros personales, hogar, autos, vida y protección financiera integrados con banca.',
    ownershipType: 'Privada internacional · Regulada por BCU',
    categories: ['Automóviles', 'Hogar', 'Vida y Salud'],
    hasRoadsideAssistance: true,
    roadsidePhone: '0800 8012',
    roadsideDial: '08008012',
    roadsideLabel: 'Asistencia vehicular y siniestros 24 hs',
    customerServicePhone: '2916 5555',
    website: 'https://www.zurichsantander.com.uy',
    claimsReportWindow: 'Dentro de las 72 horas del siniestro',
    accentHex: '#0284C7',
    policies: [
      {
        name: 'Auto Protección Total / Terceros Completo',
        tier: 'Automóviles',
        summary: 'Pólizas de auto con contratación directa, débito automático y asistencia vial.',
        covers: [
          'Responsabilidad Civil y SOA',
          'Hurto e incendio (y daños propios en plan Todo Riesgo)',
          'Auxilio mecánico y remolque 24 hs',
        ],
        excludes: [
          'Uso comercial no autorizado en póliza',
        ],
        deductibleInfo: 'Deducible fijo según valor del vehículo en planes Todo Riesgo.',
      },
      {
        name: 'Protección Hogar y Objetos Personales',
        tier: 'Hogar y Celulares',
        summary: 'Cobertura para vivienda, robo en vía pública de bolso/celular y compras protegidas.',
        covers: [
          'Incendio y hurto domiciliario con asistencia de urgencia 24 hs',
          'Robo en vía pública de dispositivos electrónicos y documentación',
        ],
        excludes: [
          'Extravío simple o descuido sin violencia ni arrebato',
        ],
        deductibleInfo: 'Sin deducible en asistencias del hogar.',
        isNew: true,
      },
    ],
    benefits: [
      'Débito automático directo y gestión simplificada sin papeleo',
      'Cobertura de robo en vía pública y protección de tarjetas/dispositivos',
      'Asistencia domiciliaria 24 hs incluida en planes de hogar',
    ],
    newPoliciesHighlight: 'Nuevas coberturas digitales contra robo en vía pública (celular, notebook, documentos) y protección cibernética para compras y transferencias.',
    crashInstructions: [
      'Detenete en lugar seguro, encendé balizas y verificá si hay lesionados (911/104).',
      'Llamá a la línea de asistencia 0800 8012 o al teléfono indicado en tu certificado de póliza.',
      'Tomá fotos y datos del tercero involucrado.',
      'Realizá la denuncia formal dentro de las 72 horas.',
    ],
    requiredDocsForClaim: [
      'Cédula y libreta de conducir',
      'Libreta de propiedad del auto',
      'Número de póliza y fotos del accidente',
    ],
  },
  {
    id: 'metlife',
    shortName: 'MetLife',
    name: 'MetLife Seguros Uruguay',
    tagline: 'Líder especializada en seguros de vida, accidentes personales, salud y ahorro/retiro.',
    ownershipType: 'Privada internacional · Regulada por BCU',
    categories: ['Vida y Salud'],
    hasRoadsideAssistance: false,
    roadsidePhone: '2902 7000',
    roadsideDial: '29027000',
    roadsideLabel: 'Atención de siniestros y beneficiarios',
    customerServicePhone: '2902 7000',
    website: 'https://www.metlife.com.uy',
    claimsReportWindow: 'Notificación al ocurrir el evento o internación',
    accentHex: '#0D9488',
    policies: [
      {
        name: 'Seguro de Vida y Protección Familiar',
        tier: 'Vida y Retiro',
        summary: 'Respaldo económico para tu familia ante fallecimiento, invalidez o enfermedades graves.',
        covers: [
          'Indemnización por fallecimiento o invalidez total y permanente',
          'Adelanto de capital por enfermedades críticas (cáncer, infarto, ACV)',
          'Opciones con componente de ahorro a largo plazo',
        ],
        excludes: [
          'Preexistencias médicas no declaradas al contratar',
        ],
        deductibleInfo: 'No aplica deducible en indemnizaciones de vida.',
      },
      {
        name: 'Accidentes Personales y Renta por Internación',
        tier: 'Salud y Accidentes',
        summary: 'Ideal para trabajadores independientes: paga renta diaria si un accidente o choque te impide trabajar.',
        covers: [
          'Renta diaria por internación hospitalaria tras accidente de tránsito o laboral',
          'Reintegro de gastos médicos y fracturas por accidente',
        ],
        excludes: [
          'Lesiones derivadas de actividades ilícitas o competencia profesional sin endoso',
        ],
        deductibleInfo: 'Sin deducible; algunas rentas aplican franquicia temporal de 24–48 hs de internación.',
        isNew: true,
      },
    ],
    benefits: [
      'Complementa el seguro del auto cubriendo tus ingresos y gastos médicos tras un choque',
      'Libre designación de beneficiarios sin pasar por trámites sucesorios complejos',
      'Cobertura válida las 24 horas en todo el mundo',
    ],
    newPoliciesHighlight: 'Planes de Accidentes Personales orientados a conductores de plataformas, independientes y motociclistas con pago rápido por fracturas o internación.',
    crashInstructions: [
      'Si sufriste un accidente de tránsito con lesiones o internación, priorizá la atención médica (104 / 911).',
      'Conservá historia clínica, certificados médicos y parte policial del siniestro.',
      'Comunicate con MetLife al 2902 7000 para activar la cobertura de Accidentes Personales o Renta Hospitalaria.',
    ],
    requiredDocsForClaim: [
      'Cédula de identidad del asegurado o beneficiario',
      'Informe médico de urgencia / alta hospitalaria',
      'Parte policial en caso de accidente de tránsito',
    ],
  },
];

export const POLICY_TIERS: PolicyTierComparison[] = [
  {
    id: 'soa',
    name: 'SOA (Obligatorio)',
    shortDescription: 'Exigido por la Ley 18.412 para circular en Uruguay. Solo cubre daños personales a terceros.',
    idealFor: 'Mínimo legal indispensable (nunca cubre chapa ni robo)',
    mandatoryInUruguay: true,
    deductibleApplies: 'No aplica',
    coverageMatrix: {
      lesionesTerceros: 'Sí (tope legal en UI)',
      danosBienesTerceros: 'No cubre',
      hurtoTotalParcial: 'No cubre',
      incendio: 'No cubre',
      danosPropiosChoque: 'No cubre',
      cristalesGranizo: 'No cubre',
      auxilioMecanico: 'No incluye',
      mercosur: 'Solo territorio uruguayo',
    },
  },
  {
    id: 'rc',
    name: 'Responsabilidad Civil',
    shortDescription: 'Cubre lesiones y daños materiales que ocasiones a otros vehículos o propiedades.',
    idealFor: 'Vehículos antiguos con bajo valor de mercado',
    deductibleApplies: 'No aplica en RC',
    coverageMatrix: {
      lesionesTerceros: 'Sí (ampliado sobre SOA)',
      danosBienesTerceros: 'Sí (autos, muros, columnas)',
      hurtoTotalParcial: 'No cubre',
      incendio: 'No cubre',
      danosPropiosChoque: 'No cubre',
      cristalesGranizo: 'No cubre',
      auxilioMecanico: 'Básico según compañía',
      mercosur: 'Carta Verde incluida',
    },
  },
  {
    id: 'terceros-completo',
    name: 'Terceros Completo / Triple',
    shortDescription: 'El plan más equilibrado en Uruguay: Terceros + Hurto + Incendio + Auxilio.',
    idealFor: 'Autos usados de uso diario urbano y ruta',
    deductibleApplies: 'Solo en cristales/parciales si aplica',
    coverageMatrix: {
      lesionesTerceros: 'Sí (ampliado)',
      danosBienesTerceros: 'Sí',
      hurtoTotalParcial: 'Sí (total y parcial)',
      incendio: 'Sí (total y parcial)',
      danosPropiosChoque: 'No cubre choque propio',
      cristalesGranizo: 'Cristales según plan',
      auxilioMecanico: 'Sí, 24 hs + grúa',
      mercosur: 'Sí (Carta Verde)',
    },
  },
  {
    id: 'todo-riesgo',
    name: 'Todo Riesgo (Con / Sin Deducible)',
    shortDescription: 'Cubre también los daños de tu propio auto tras choque, vuelco o granizo.',
    idealFor: 'Autos 0 km, modelos recientes o financiados',
    deductibleApplies: 'Fijo, % o Cero Deducible',
    coverageMatrix: {
      lesionesTerceros: 'Sí (máximo tope)',
      danosBienesTerceros: 'Sí',
      hurtoTotalParcial: 'Sí (total y parcial)',
      incendio: 'Sí (total y parcial)',
      danosPropiosChoque: 'Sí (total y parcial)',
      cristalesGranizo: 'Sí (granizo, inundación, vidrios)',
      auxilioMecanico: 'Completo 24 hs + km amplio',
      mercosur: 'Sí (cobertura integral)',
    },
  },
];

export const CRASH_CHECKLIST_STEPS: CrashChecklistStep[] = [
  {
    id: 'step-1-seguridad',
    stepNumber: '01',
    title: 'Asegurá la zona y encendé las balizas',
    critical: true,
    description: 'Detené el vehículo sin obstruir innecesariamente si es un roce menor, encendé las balizas y colocá el triángulo reflectivo a 30–50 metros.',
    details: [
      'Usá chaleco reflectivo antes de bajar si estás en ruta nacional o de noche.',
      'Apagá el motor si percibís olor a combustible o humo.',
    ],
  },
  {
    id: 'step-2-heridos',
    stepNumber: '02',
    title: 'Verificá si hay personas lesionadas',
    critical: true,
    description: 'Si hay heridos o mareos, NO los muevas salvo riesgo inminente de incendio. Llamá de inmediato al 911 o al 104 (emergencia médica).',
    details: [
      'En Uruguay, el SOA (Seguro Obligatorio) cubre atención médica de lesionados en el choque.',
      'Si hay heridos es obligatorio esperar a la Policía / Policía Caminera para el parte y espirometría.',
    ],
  },
  {
    id: 'step-3-calma',
    stepNumber: '03',
    title: 'No discutas ni asumas culpas en el lugar',
    description: 'Mantené la calma. No firmes acuerdos privados ni reconozcas responsabilidad verbalmente: los peritos de las aseguradoras determinan la responsabilidad.',
    details: [
      'Si el otro conductor se muestra agresivo o se da a la fuga, quedate dentro del auto con puertas trabadas y llamá al 911.',
    ],
  },
  {
    id: 'step-4-fotos-datos',
    stepNumber: '04',
    title: 'Sacá fotos y pedí todos los datos del otro conductor',
    description: 'Antes de mover los autos (si es seguro), tomá fotos claras de la posición, patentes, daños y el cartel de la calle o mojón de ruta.',
    details: [
      'Fotografiá: cédula de identidad, libreta de conducir, libreta de propiedad del auto y tarjeta/certificado del seguro.',
      'Anotá teléfono de contacto y datos de testigos si los hubiera.',
    ],
  },
  {
    id: 'step-5-policia',
    stepNumber: '05',
    title: 'Evaluá si corresponde llamar a la Policía (911 / 108)',
    description: 'En choques simples sin lesionados en ciudad, no es obligatorio esperar parte policial: basta intercambiar datos y denunciar en tu seguro.',
    details: [
      'SÍ llamá al 911 o 108 (Caminera en rutas) si: hay heridos, el otro no tiene seguro, se niega a dar datos, aparenta estar alcoholizado o hubo daños a propiedad pública.',
    ],
  },
  {
    id: 'step-6-auxilio',
    stepNumber: '06',
    title: 'Llamá al auxilio de tu aseguradora con tu GPS listo',
    critical: true,
    description: 'Usá el botón de asistencia arriba para llamar directo a tu compañía y dictarle tus coordenadas exactas al operador.',
    details: [
      'Pedí el número de gestión o siniestro antes de cortar.',
      'Si el auto no puede circular, solicitá traslado en grúa hacia tu domicilio o taller.',
    ],
  },
  {
    id: 'step-7-denuncia',
    stepNumber: '07',
    title: 'Realizá la denuncia formal dentro de las 48–72 horas',
    description: 'Aunque el daño sea mínimo o no hayas tenido la culpa, hacé la denuncia administrativa en tu aseguradora por web, WhatsApp o corredor.',
    details: [
      'Dejar pasar el plazo sin avisar puede generar problemas para cubrir reclamos posteriores del tercero.',
    ],
  },
];

export const NEW_POLICY_TRENDS: NewPolicyTrend[] = [
  {
    id: 'ev-hybrid',
    title: 'Pólizas específicas para Autos Eléctricos e Híbridos',
    category: 'Movilidad Sustentable',
    summary: 'Las principales aseguradoras uruguayas incorporaron módulos dedicados para vehículos eléctricos, cubriendo baterías de alto voltaje, cable de carga y cargador domiciliario (wallbox).',
    benefits: [
      'Remolque en grúa sin cargo hasta punto de carga UTE cercano si te quedás sin batería',
      'Cobertura del cargador hogareño ante picos de tensión o hurto del cable',
      'Talleres certificados en alta tensión',
    ],
    availableAt: 'BSE · Porto Seguro · Seguros SURA · Berkley',
  },
  {
    id: 'micro-mobility',
    title: 'Seguros para Bicicletas, Monopatines y Movilidad Urbana',
    category: 'Movilidad Personal',
    summary: 'Cobertura accesible pensada para quienes se trasladan en bicicleta eléctrica, tradicional o monopatín en Montevideo y ciudades del interior.',
    benefits: [
      'Robo en vía pública o desde domicilio con candado',
      'Responsabilidad Civil ante daños ocasionados a peatones o vehículos',
      'Asistencia médica por caída o accidente vial',
    ],
    availableAt: 'BSE · Seguros SURA · Porto Seguro',
  },
  {
    id: 'whatsapp-express',
    title: 'Denuncia Express por WhatsApp y Peritaje por Fotos',
    category: 'Atención Digital',
    summary: 'Ya no necesitás ir a una sucursal por un choque menor: enviás fotos y ubicación por WhatsApp y recibís orden de reparación o aprobación digital.',
    benefits: [
      'Seguimiento en tiempo real de la grúa desde el celular',
      'Inspección previa digital al contratar o renovar la póliza',
      'Emisión inmediata de Carta Verde digital para viajar al Mercosur',
    ],
    availableAt: 'BSE · Porto Seguro · MAPFRE · Sancor · SBI · San Cristóbal · SURA',
  },
  {
    id: 'included-perks',
    title: 'Beneficios incluidos que muchos conductores desconocen',
    category: 'Servicios Extra',
    summary: 'La mayoría de las pólizas completas en Uruguay incluyen asistencias gratuitas que podés usar incluso sin haber chocado.',
    benefits: [
      'Envío de combustible de emergencia, recarga de batería y cambio de rueda pinchada',
      'Cerrajería automotriz si dejaste las llaves adentro del vehículo',
      'Auto sustituto durante días de taller o asistencia domiciliaria en planes combinados',
    ],
    availableAt: 'Todas las aseguradoras con cobertura Terceros Completo y Todo Riesgo',
  },
];
