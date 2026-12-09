import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { wa, INSTAGRAM_URL } from "@/lib/site";
import { WhatsApp, ArrowRight } from "@/components/icons";
import base from "../portfolio.module.css";
import s from "./case.module.css";
import {
  PERIOD, TOTALS, YEARS, MONTHS, FRONTS, TOP_CAMPAIGNS, PLATFORMS_30D, brl, num,
} from "./data";

export const metadata: Metadata = {
  title: "Estudo de caso Meta Ads — Criae",
  description:
    "Três anos de Meta Ads: como o custo por conversa no WhatsApp caiu de R$ 20,55 para R$ 2,74.",
  alternates: { canonical: "/portfolio/meta-ads" },
};

const WA_MSG =
  "Olá! Vi o estudo de caso de Meta Ads da Criae e quero conversar sobre tráfego pago para minha empresa.";

const cpc = (i: number, c: number) => i / c;
const MONTH_ABBR = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function MonthlyChart() {
  const W = 960, H = 300, padL = 44, padR = 8, padT = 16, padB = 40;
  const max = 800;
  const bw = (W - padL - padR) / MONTHS.length;
  const y = (v: number) => padT + (H - padT - padB) * (1 - v / max);
  const ticks = [0, 200, 400, 600, 800];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={s.chart} role="img"
      aria-label="Conversas iniciadas por mês, de março de 2024 a novembro de 2026. Picos acima de 400 por mês ao longo de 2026.">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={padL} x2={W - padR} y1={y(t)} y2={y(t)} className={s.grid} />
          <text x={padL - 8} y={y(t) + 4} textAnchor="end" className={s.axis}>{t}</text>
        </g>
      ))}
      {MONTHS.map((d, i) => {
        const x = padL + i * bw;
        const [yy, mm] = d.m.split("-");
        const label = mm === "01" || i === 0 ? `${MONTH_ABBR[+mm - 1]}/${yy.slice(2)}` : "";
        const is26 = yy === "2026";
        return (
          <g key={d.m}>
            {d.conv === null ? (
              <rect x={x + bw * 0.2} y={y(0) - 2} width={bw * 0.6} height={2} className={s.gap}>
                <title>{`${d.m}: sem registros exibidos`}</title>
              </rect>
            ) : (
              <rect x={x + bw * 0.14} y={y(d.conv)} width={bw * 0.72}
                height={Math.max(y(0) - y(d.conv), 1)} rx={3}
                className={is26 ? s.barHot : s.bar}>
                <title>{`${d.m}: ${num(d.conv)} conversas · ${brl(d.invest ?? 0)}`}</title>
              </rect>
            )}
            {label && (
              <text x={x + bw / 2} y={H - padB + 20} textAnchor="middle" className={s.axis}>{label}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function MetaAdsCase() {
  const best = YEARS[YEARS.length - 1];
  const first = YEARS[0];
  const drop = 1 - cpc(best.invest, best.conversations) / cpc(first.invest, first.conversations);
  const maxFrontCost = Math.max(...FRONTS.map((f) => cpc(f.invest, f.conversations)));
  const platTotal = PLATFORMS_30D.reduce((a, p) => a + p.invest, 0);

  return (
    <>
      <header className={base.bar}>
        <div className={`container ${base.barInner}`}>
          <a href="/portfolio" className={base.brand}>Criae<span>.</span></a>
          <a className="btn btn--primary" href={wa(WA_MSG)} target="_blank" rel="noopener noreferrer">
            <WhatsApp width={17} height={17} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className={base.hero}>
          <div className="container">
            <Reveal><a href="/portfolio" className={s.back}>← Portfólio</a></Reveal>
            <Reveal delay={0.03}><span className="eyebrow">Estudo de caso · Meta Ads</span></Reveal>
            <Reveal delay={0.06}>
              <h1 className={base.heroTitle}>
                De R$&nbsp;20,55 para <span className={base.hl}>R$&nbsp;2,74</span> por conversa.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={base.heroSub}>
                Três anos de anúncios no Facebook e Instagram para uma empresa de
                serviços e cursos profissionalizantes de Sorocaba. A virada veio
                quando a verba saiu de alcance e cliques e passou a gerar conversa
                direta no WhatsApp.
              </p>
            </Reveal>
          </div>
        </section>

        {/* KPIs */}
        <section className={s.kpis}>
          <div className={`container ${s.kpiGrid}`}>
            {[
              { v: num(TOTALS.conversations), l: "conversas iniciadas no WhatsApp" },
              { v: `−${Math.round(drop * 100)}%`, l: "no custo por conversa (2024 → 2026)" },
              { v: num(TOTALS.linkClicks), l: "cliques no link" },
              { v: `${(TOTALS.impressions / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi`, l: "impressões entregues" },
            ].map((k, i) => (
              <Reveal key={k.l} delay={i * 0.04} className={s.kpi}>
                <strong>{k.v}</strong>
                <span>{k.l}</span>
              </Reveal>
            ))}
          </div>
          <div className="container">
            <p className={s.fine}>
              {brl(TOTALS.invest)} investidos em {TOTALS.campaigns} campanhas · {PERIOD.start} a {PERIOD.end}
            </p>
          </div>
        </section>

        {/* EVOLUÇÃO ANUAL */}
        <section className="section">
          <div className="container">
            <Reveal><span className="eyebrow">A virada</span></Reveal>
            <Reveal delay={0.05}>
              <h2 className="s-title">Mais conversa com <span className="hl">cada real investido.</span></h2>
            </Reveal>
            <div className={s.years}>
              {YEARS.map((y, i) => {
                const c = cpc(y.invest, y.conversations);
                return (
                  <Reveal key={y.year} delay={i * 0.05} className={`${s.yearCard} ${i === YEARS.length - 1 ? s.yearHot : ""}`}>
                    <span className={s.yearLabel}>{y.year}</span>
                    <strong className={s.yearCost}>{brl(c)}</strong>
                    <span className={s.yearUnit}>por conversa</span>
                    <div className={s.yearMeta}>
                      <span>{num(y.conversations)} conversas</span>
                      <span>{brl(y.invest, 0)} investidos</span>
                    </div>
                    <p className={s.yearNote}>{y.note}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* MENSAL */}
        <section className="section section--alt">
          <div className="container">
            <Reveal><span className="eyebrow">Mês a mês</span></Reveal>
            <Reveal delay={0.05}>
              <h2 className="s-title">Conversas iniciadas <span className="hl">por mês.</span></h2>
            </Reveal>
            <Reveal delay={0.1} className={s.chartWrap}>
              <MonthlyChart />
              <div className={s.legend}>
                <span><i className={s.lgHot} /> 2026</span>
                <span><i className={s.lgBase} /> 2024–2025</span>
                <span><i className={s.lgGap} /> mês sem registros</span>
              </div>
            </Reveal>
            <p className={s.fine}>
              Com verba mensal parecida com a de 2024 (cerca de R$ 1,2 mil), 2026
              passou a gerar entre 250 e 700 conversas por mês.
            </p>
          </div>
        </section>

        {/* O QUE FUNCIONOU */}
        <section className="section">
          <div className="container">
            <Reveal><span className="eyebrow">O que funcionou</span></Reveal>
            <Reveal delay={0.05}>
              <h2 className="s-title">Oferta clara <span className="hl">conversa mais barato.</span></h2>
            </Reveal>

            <div className={s.split}>
              <Reveal className={s.panel}>
                <h3>Custo por conversa por frente</h3>
                <ul className={s.bars}>
                  {FRONTS.map((f) => {
                    const c = cpc(f.invest, f.conversations);
                    return (
                      <li key={f.name}>
                        <div className={s.barRow}><span>{f.name}</span><strong>{brl(c)}</strong></div>
                        <div className={s.track}><div className={s.fill} style={{ width: `${(c / maxFrontCost) * 100}%` }} /></div>
                        <small>{num(f.conversations)} conversas · {brl(f.invest, 0)}</small>
                      </li>
                    );
                  })}
                </ul>
                <p className={s.panelNote}>
                  Campanhas com produto e chamada direta (cursos, formação)
                  custaram até 5× menos por conversa que as institucionais.
                </p>
              </Reveal>

              <Reveal delay={0.06} className={s.panel}>
                <h3>Campanhas que mais geraram conversa</h3>
                <table className={s.table}>
                  <thead><tr><th>Campanha</th><th>Conversas</th><th>Custo</th></tr></thead>
                  <tbody>
                    {TOP_CAMPAIGNS.map((t) => (
                      <tr key={t.name}>
                        <td>{t.name}</td>
                        <td>{num(t.conversations)}</td>
                        <td>{brl(cpc(t.invest, t.conversations))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <h3 className={s.mt}>Onde a verba rendeu · últimos 30 dias</h3>
                <ul className={s.bars}>
                  {PLATFORMS_30D.map((p) => (
                    <li key={p.name}>
                      <div className={s.barRow}><span>{p.name}</span><strong>{brl(cpc(p.invest, p.conversations))}/conversa</strong></div>
                      <div className={s.track}><div className={s.fillInk} style={{ width: `${(p.invest / platTotal) * 100}%` }} /></div>
                      <small>{Math.round((p.invest / platTotal) * 100)}% da verba · {num(p.conversations)} conversas</small>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* TRANSPARÊNCIA */}
        <section className="section section--alt">
          <div className="container">
            <Reveal><span className="eyebrow">Transparência</span></Reveal>
            <div className={s.notes}>
              <p><strong>Dados reais, cliente anonimizado.</strong> Números extraídos do Gerenciador de Anúncios da Meta em 13/11/2026; nomes e identificadores foram substituídos.</p>
              <p><strong>Conversa não é venda.</strong> Medimos conversas iniciadas no WhatsApp. Qualificação e fechamento dependem do atendimento comercial e não entram nestes números.</p>
              <p><strong>Sem maquiagem.</strong> Meses sem registros aparecem como lacuna, não como zero. 2026 vai até 13/11.</p>
            </div>
            <a className="btn btn--primary" href="/portfolio/estudo-meta-ads.html" style={{ marginTop: "1.8rem" }}>
              Ver estudo completo com receita estimada <ArrowRight width={18} height={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* CTA */}
        <section className={base.cta}>
          <div className="container">
            <Reveal className={base.ctaInner}>
              <h2 className={base.ctaTitle}>Quer esse resultado <span className="hl">no seu WhatsApp?</span></h2>
              <p className={base.ctaSub}>A gente analisa sua conta de anúncios e mostra onde a verba está vazando.</p>
              <a className="btn btn--accent btn--lg" href={wa(WA_MSG)} target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp <ArrowRight width={20} height={20} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className={base.foot}>
        <div className={`container ${base.footInner}`}>
          <span>CRIAE. Do digital para o negócio, de verdade.</span>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@criaepro</a>
        </div>
      </footer>
    </>
  );
}
