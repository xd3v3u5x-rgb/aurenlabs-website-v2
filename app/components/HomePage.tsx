import Link from "next/link";
import { content, Locale, localizedPath } from "../content";
import { SiteShell } from "./SiteShell";

type SectionHeadingProps = {
  eyebrow: string;
  headline: string;
  body?: string;
  centered?: boolean;
};

const heroPillars = {
  "zh-TW": ["Knowledge Graph", "Workflow Engine", "Agent Control", "Governance"],
  en: ["Knowledge Graph", "Workflow Engine", "Agent Control", "Governance"],
} satisfies Record<Locale, string[]>;

const operatingLayers = {
  "zh-TW": ["Identity", "Knowledge", "Workflow", "Meeting", "AI Agent", "AIoT"],
  en: ["Identity", "Knowledge", "Workflow", "Meeting", "AI Agent", "AIoT"],
} satisfies Record<Locale, string[]>;

const systemSignals = {
  "zh-TW": [
    ["Context", "跨系統同步"],
    ["Agents", "角色型部署"],
    ["Governance", "權限邊界"],
  ],
  en: [
    ["Context", "Cross-system sync"],
    ["Agents", "Role-based deployment"],
    ["Governance", "Permission boundary"],
  ],
} satisfies Record<Locale, string[][]>;

export function HomePage({ locale }: { locale: Locale }) {
  const copy = content[locale];

  return (
    <SiteShell locale={locale}>
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1>
              <span>{copy.hero.headlineTop}</span>
              <span>{copy.hero.headlineBottom}</span>
            </h1>
            <p className="hero-subheadline">{copy.hero.subheadline}</p>
            <p className="hero-support">{copy.hero.support}</p>
            <div className="cta-row">
              <Link className="button primary" href={localizedPath(locale, "contact")}>
                {copy.hero.primaryCta}
              </Link>
              <Link className="button secondary" href={localizedPath(locale, "auren-os")}>
                {copy.hero.secondaryCta}
              </Link>
            </div>
            <div className="hero-proof-grid" aria-label="AUREN OS operating pillars">
              {heroPillars[locale].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
          <AurenDashboard locale={locale} />
        </section>

        <section className="problem-section section-pad">
          <SectionHeading
            eyebrow={copy.problem.eyebrow}
            headline={copy.problem.headline}
            body={copy.problem.body}
          />
          <div className="problem-grid" aria-label="Fragmented enterprise tools">
            {copy.problem.cards.map((item) => (
              <article className="problem-card" key={item.title}>
                <span />
                <strong>{item.title}</strong>
                <small>{item.body}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="platform-section section-pad">
          <SectionHeading
            eyebrow={copy.platform.eyebrow}
            headline={copy.platform.headline}
            body={copy.platform.body}
            centered
          />
          <PlatformDiagram capabilities={copy.platform.capabilities.map((item) => item.title)} />
        </section>

        <section className="connects-section section-pad">
          <SectionHeading
            eyebrow={copy.connects.eyebrow}
            headline={copy.connects.headline}
            body={copy.connects.body}
          />
          <div className="capability-grid">
            {copy.platform.capabilities.map((item) => (
              <article className="feature-card" key={item.title}>
                <span className="card-index">{item.title.slice(0, 2)}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="product-section">
          <div className="product-inner">
            <div>
              <SectionHeading
                eyebrow={copy.pro.eyebrow}
                headline={copy.pro.headline}
                body={copy.pro.body}
              />
              <div className="product-stat-grid">
                {copy.pro.stats.map((item) => (
                  <article className="dark-stat" key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.body}</span>
                  </article>
                ))}
              </div>
            </div>
            <ProductDashboard locale={locale} />
          </div>
        </section>

        <section className="use-case-section section-pad">
          <SectionHeading
            eyebrow={copy.useCases.eyebrow}
            headline={copy.useCases.headline}
            body={copy.useCases.body}
            centered
          />
          <div className="use-case-grid">
            {copy.useCases.cards.map((item) => (
              <article className="use-case-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="split-showcase section-pad">
          <div>
            <SectionHeading
              eyebrow={copy.wisdom.eyebrow}
              headline={copy.wisdom.headline}
              body={copy.wisdom.body}
            />
            <MeetingModule steps={copy.wisdom.steps} />
          </div>
          <div>
            <SectionHeading
              eyebrow={copy.aiot.eyebrow}
              headline={copy.aiot.headline}
              body={copy.aiot.body}
            />
            <AiotModule nodes={copy.aiot.nodes} />
          </div>
        </section>

        <section className="wins-section section-pad">
          <SectionHeading
            eyebrow={copy.wins.eyebrow}
            headline={copy.wins.headline}
            centered
          />
          <div className="wins-grid">
            {copy.wins.items.map((item, index) => (
              <article className="win-card" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="pilot-section">
          <div className="pilot-card">
            <div>
              <p className="eyebrow">Enterprise Pilot CTA</p>
              <h2>{copy.finalCta.headline}</h2>
              <p>{copy.finalCta.body}</p>
            </div>
            <Link className="button primary light" href={localizedPath(locale, "contact")}>
              {copy.finalCta.cta}
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}

function SectionHeading({ eyebrow, headline, body, centered }: SectionHeadingProps) {
  return (
    <div className={`section-heading${centered ? " centered" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{headline}</h2>
      {body ? <p>{body}</p> : null}
    </div>
  );
}

function PlatformDiagram({ capabilities }: { capabilities: string[] }) {
  return (
    <div className="platform-diagram" aria-label="AUREN OS platform diagram">
      <div className="platform-frame">
        {operatingLayers.en.map((layer) => (
          <span key={layer}>{layer}</span>
        ))}
      </div>
      <div className="platform-core">
        <small>Enterprise Operating Layer</small>
        <strong>AUREN OS</strong>
        <span>Context · Permission · Execution</span>
      </div>
      {capabilities.map((item, index) => (
        <div className={`capability-card capability-${index + 1}`} key={item}>
          {item}
        </div>
      ))}
    </div>
  );
}

function AurenDashboard({ locale }: { locale: Locale }) {
  const zh = locale === "zh-TW";
  const rows = zh
    ? [
        ["企業知識庫", "已同步 42,860 筆文件與決策"],
        ["會議決策", "11 個行動項目等待確認"],
        ["跨部門流程", "7 條流程由 AI Agent 推進"],
        ["權限治理", "角色與資料邊界已套用"],
      ]
    : [
        ["Enterprise knowledge", "42,860 records synchronized"],
        ["Meeting decisions", "11 action items pending"],
        ["Cross-team workflows", "7 flows advanced by agents"],
        ["Permission governance", "Role and data boundaries applied"],
      ];

  return (
    <div className="dashboard-visual os-command-center" aria-label="AUREN OS dashboard preview">
      <div className="dashboard-topbar">
        <span />
        <strong>AUREN OS Command Center</strong>
        <em>{zh ? "企業 AI 作業層" : "Enterprise AI operating layer"}</em>
      </div>
      <div className="os-map">
        {operatingLayers[locale].map((layer) => (
          <span key={layer}>{layer}</span>
        ))}
      </div>
      <div className="dashboard-grid">
        <div className="metric-panel primary-metric">
          <small>{zh ? "企業脈絡覆蓋率" : "Enterprise context coverage"}</small>
          <strong>94%</strong>
          <span>{zh ? "知識、流程、會議與權限同步" : "Knowledge, workflow, meetings, and permissions aligned"}</span>
        </div>
        <div className="metric-panel">
          <small>{zh ? "活躍 AI Agent" : "Active AI agents"}</small>
          <strong>18</strong>
        </div>
        <div className="metric-panel">
          <small>{zh ? "流程執行" : "Workflows"}</small>
          <strong>126</strong>
        </div>
        <div className="signal-strip">
          {systemSignals[locale].map(([label, value]) => (
            <div key={label}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <div className="operation-list">
          {rows.map(([title, detail]) => (
            <div key={title}>
              <span />
              <p>
                <strong>{title}</strong>
                <small>{detail}</small>
              </p>
              <em>Ready</em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductDashboard({ locale }: { locale: Locale }) {
  const zh = locale === "zh-TW";
  const labels = zh
    ? [
        ["法務審核", "合約條款比對與風險摘要"],
        ["客戶回覆", "CRM 脈絡與產品知識引用"],
        ["採購追蹤", "跨部門簽核節點推進"],
        ["會議待辦", "決策回寫至流程與知識庫"],
        ["知識更新", "SOP 版本同步與治理"],
      ]
    : [
        ["Legal review", "Clause comparison and risk summary"],
        ["Customer response", "CRM context with product knowledge"],
        ["Procurement follow-up", "Cross-team approval progress"],
        ["Meeting actions", "Decisions synced to workflows"],
        ["Knowledge update", "SOP versioning and governance"],
      ];

  return (
    <div className="product-dashboard" aria-label="AUREN OS PRO product dashboard mockup">
      <div className="product-dashboard-header">
        <div>
          <strong>AUREN OS PRO</strong>
          <span>{zh ? "企業營運中樞" : "Enterprise operations hub"}</span>
        </div>
        <em>{zh ? "Pilot Workspace" : "Pilot Workspace"}</em>
      </div>
      <div className="product-kpi-row">
        <div>
          <small>{zh ? "知識覆蓋" : "Knowledge coverage"}</small>
          <strong>42.8k</strong>
        </div>
        <div>
          <small>{zh ? "自動流程" : "Automated flows"}</small>
          <strong>126</strong>
        </div>
        <div>
          <small>{zh ? "角色 Agent" : "Role agents"}</small>
          <strong>18</strong>
        </div>
      </div>
      <div className="product-dashboard-main">
        <div className="agent-panel">
          <span>AI Agent Framework</span>
          <strong>{zh ? "角色型任務編排" : "Role-based orchestration"}</strong>
          <div className="agent-orbit">
            <i />
            <i />
            <i />
            <b />
          </div>
        </div>
        <div className="task-stack">
          {labels.map(([label, detail], index) => (
            <div key={label}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>
                <strong>{label}</strong>
                <small>{detail}</small>
              </p>
              <em>{index < 3 ? "Active" : "Queued"}</em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MeetingModule({ steps }: { steps: string[] }) {
  return (
    <div className="meeting-module" aria-label="Wisdom Live meeting intelligence module">
      <div className="meeting-wave">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="meeting-steps">
        {steps.map((step) => (
          <span key={step}>{step}</span>
        ))}
      </div>
    </div>
  );
}

function AiotModule({ nodes }: { nodes: string[] }) {
  return (
    <div className="aiot-module" aria-label="AIoT ecosystem extension module">
      <div className="device-figure">
        <span />
        <strong>AUREN Companion</strong>
      </div>
      <div className="aiot-nodes">
        {nodes.map((node) => (
          <span key={node}>{node}</span>
        ))}
      </div>
    </div>
  );
}
