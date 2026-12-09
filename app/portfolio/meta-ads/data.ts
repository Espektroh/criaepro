// Estudo de caso Meta Ads — dados anonimizados enviados pelo Felipe (extração 13/11/2026).
// Fonte: Resumo_Mensal_Maximo.csv, Resumo_Anual_Maximo.csv, Campanhas_Historico_Maximo.csv
// e detalhamentos de 30 dias. Valores em BRL. Não somar janelas sobrepostas.

export const PERIOD = { start: "out/2023", end: "nov/2026" };

export const TOTALS = {
  invest: 25020.13,
  impressions: 6776912,
  reach: 2811396,
  linkClicks: 68835,
  lpv: 11242,
  conversations: 5715,
  campaigns: 86,
};

export const YEARS = [
  { year: "2024", invest: 9000.04, conversations: 438, linkClicks: 39591, note: "Foco em alcance e tráfego" },
  { year: "2025", invest: 2906.77, conversations: 488, linkClicks: 1208, note: "Transição para conversas" },
  { year: "2026", invest: 13113.92, conversations: 4789, linkClicks: 28038, note: "Conversas no WhatsApp · até 13/11" },
];

// null = mês sem registros exibidos pela Meta (não significa zero)
export const MONTHS: { m: string; invest: number | null; conv: number | null }[] = [
  { m: "2024-03", invest: 334.17, conv: 0 },
  { m: "2024-04", invest: 823.41, conv: 29 },
  { m: "2024-05", invest: 1476.47, conv: 24 },
  { m: "2024-06", invest: null, conv: null },
  { m: "2024-07", invest: 1162.53, conv: 2 },
  { m: "2024-08", invest: 2167.32, conv: 47 },
  { m: "2024-09", invest: 800, conv: 34 },
  { m: "2024-10", invest: 458.94, conv: 96 },
  { m: "2024-11", invest: 1090.43, conv: 139 },
  { m: "2024-12", invest: 686.77, conv: 67 },
  { m: "2025-01", invest: 226.41, conv: 61 },
  { m: "2025-02", invest: 833.51, conv: 110 },
  { m: "2025-03", invest: 916.91, conv: 131 },
  { m: "2025-04", invest: 23.16, conv: 0 },
  { m: "2025-05", invest: null, conv: null },
  { m: "2025-06", invest: null, conv: null },
  { m: "2025-07", invest: null, conv: null },
  { m: "2025-08", invest: null, conv: null },
  { m: "2025-09", invest: null, conv: null },
  { m: "2025-10", invest: 274.85, conv: 114 },
  { m: "2025-11", invest: 631.93, conv: 72 },
  { m: "2025-12", invest: null, conv: null },
  { m: "2026-01", invest: 812.9, conv: 710 },
  { m: "2026-02", invest: 1024.55, conv: 314 },
  { m: "2026-03", invest: 1489.23, conv: 320 },
  { m: "2026-04", invest: 2114.15, conv: 359 },
  { m: "2026-05", invest: 1229.82, conv: 601 },
  { m: "2026-06", invest: 1229.97, conv: 590 },
  { m: "2026-07", invest: 1229.85, conv: 462 },
  { m: "2026-08", invest: 1231.02, conv: 427 },
  { m: "2026-09", invest: 1141.67, conv: 441 },
  { m: "2026-10", invest: 966.76, conv: 306 },
  { m: "2026-11", invest: 644, conv: 259 },
];

// Frentes com objetivo de conversa (comparáveis entre si)
export const FRONTS = [
  { name: "Clube esportivo", invest: 3972.81, conversations: 2140 },
  { name: "Capacitação profissional", invest: 6415.55, conversations: 2804 },
  { name: "Institucional", invest: 6663.84, conversations: 689 },
];

export const TOP_CAMPAIGNS = [
  { name: "Cursos · clube esportivo", invest: 2825.01, conversations: 2051 },
  { name: "Formação de vigilantes", invest: 1211.33, conversations: 1088 },
  { name: "Vigilância bancária", invest: 520.99, conversations: 249 },
  { name: "Formação de vigilantes · WhatsApp", invest: 244.23, conversations: 154 },
];

// Últimos 30 dias (13/10 a 11/11/2026)
export const PLATFORMS_30D = [
  { name: "Facebook", invest: 633.3, conversations: 206 },
  { name: "Instagram", invest: 277.4, conversations: 120 },
];

export const brl = (v: number, d = 2) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: d, maximumFractionDigits: d });
export const num = (v: number) => v.toLocaleString("pt-BR");
