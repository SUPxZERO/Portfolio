import type { SchematicType } from '../../data/types';

export interface ProjectSchematicProps {
  type: SchematicType;
  compact?: boolean;
  className?: string;
}

const SCHEMATIC_META: Record<
  SchematicType,
  { code: string; label: string; tag: string; ariaLabel: string }
> = {
  finops: {
    code: 'CAD-04 // RLS FINOPS',
    label: 'MULTI-COMPANY TREASURY & APPROVAL TOPOLOGY',
    tag: '132 OPENAPI · 53 MODELS · PGLITE 60/60',
    ariaLabel:
      'Architectural diagram of SEPAKAM JL multi-company FinOps topology with Nuxt 3 SPA, Hono OpenAPI, PostgreSQL 16 FORCE RLS entity vaults, Telegram approvals, and AES-256 disaster recovery.',
  },
  'cloud-pub': {
    code: 'CAD-06 // ENCRYPTED BUS',
    label: '$0 24/7 ENCRYPTED CLOUD PUBLISHER',
    tag: 'AES-256-GCM · GH ACTIONS CRON · 4 CHANNELS',
    ariaLabel:
      'Architectural diagram of MarketingHub encrypted cloud publishing pipeline from SQLite WAL through AES-256-GCM vault and Supabase queue to GitHub Actions workers publishing to Meta, TikTok, YouTube, and Telegram.',
  },
  'motion-dsp': {
    code: 'CAD-07 // RENDER + DSP',
    label: 'DETERMINISTIC 60FPS FILM & AUDIO ENGINE',
    tag: 'HYPERFRAMES · -14 LUFS · 0 DOM MISS',
    ariaLabel:
      'Architectural diagram of Programmatic Motion Pipelines pairing HyperFrames, Three.js, GSAP 3, and DOM cursor hit QA with Python NumPy/SciPy audio DSP and FFmpeg -14 LUFS mastering.',
  },
  radar: {
    code: 'CAD-A3 // CRT TELEMETRY',
    label: 'REALTIME GEO-SOCIAL RADAR MESH',
    tag: 'SUPABASE RLS · DENO VAPID · PWA',
    ariaLabel:
      'Technical radar schematic of Web_Radar realtime geo-social PWA showing concentric range rings, azimuth grid, peer telemetry blips, and Supabase Realtime push bus.',
  },
};

export function ProjectSchematic({
  type,
  compact = false,
  className = '',
}: ProjectSchematicProps) {
  const meta = SCHEMATIC_META[type];
  const patternId = `arch-grid-${type}-${compact ? 'sm' : 'lg'}`;

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#0c0e12] select-none ${className}`}
    >
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="block w-full h-full"
        role="img"
        aria-label={meta.ariaLabel}
      >
        <defs>
          <pattern
            id={patternId}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="#1b202b"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>

        {/* Base obsidian field + architectural CAD grid */}
        <rect width="800" height="500" fill="#0c0e12" />
        <rect width="800" height="500" fill={`url(#${patternId})`} />

        {/* Outer technical border & corner reticles */}
        <rect
          x="18"
          y="18"
          width="764"
          height="464"
          fill="none"
          stroke="#222732"
          strokeWidth="1"
        />
        <g stroke="#7c93b0" strokeWidth="1.2" opacity="0.65">
          <path d="M 18 32 L 18 18 L 32 18" fill="none" />
          <path d="M 768 18 L 782 18 L 782 32" fill="none" />
          <path d="M 18 468 L 18 482 L 32 482" fill="none" />
          <path d="M 768 482 L 782 482 L 782 468" fill="none" />
        </g>

        {/* Header telemetry strip */}
        {!compact && (
          <g fontFamily="JetBrains Mono, ui-monospace, monospace">
            <line
              x1="18"
              y1="52"
              x2="782"
              y2="52"
              stroke="#222732"
              strokeWidth="1"
            />
            <text
              x="34"
              y="39"
              fill="#cad7e6"
              fontSize="11"
              letterSpacing="1.6"
            >
              {meta.code}
            </text>
            <text
              x="766"
              y="39"
              fill="#7c93b0"
              fontSize="10"
              letterSpacing="1.2"
              textAnchor="end"
            >
              {meta.label}
            </text>
          </g>
        )}

        {/* Type-specific architectural CAD diagram */}
        {type === 'finops' && <FinOpsDiagram />}
        {type === 'cloud-pub' && <CloudPubDiagram />}
        {type === 'motion-dsp' && <MotionDspDiagram />}
        {type === 'radar' && <RadarDiagram />}

        {/* Footer metadata rail */}
        {!compact && (
          <g fontFamily="JetBrains Mono, ui-monospace, monospace">
            <line
              x1="18"
              y1="448"
              x2="782"
              y2="448"
              stroke="#222732"
              strokeWidth="1"
            />
            <text
              x="34"
              y="469"
              fill="#636c7c"
              fontSize="10"
              letterSpacing="1.4"
            >
              ARCHITECTURAL SCHEMATIC // NON-CONFIDENTIAL TOPOLOGY
            </text>
            <text
              x="766"
              y="469"
              fill="#9aa3b2"
              fontSize="10"
              letterSpacing="1.2"
              textAnchor="end"
            >
              {meta.tag}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

function FinOpsDiagram() {
  return (
    <g fontFamily="JetBrains Mono, ui-monospace, monospace">
      {/* Horizontal flow bus */}
      <g stroke="#7c93b0" strokeWidth="1.2" fill="none">
        <line x1="210" y1="212" x2="278" y2="212" />
        <line x1="468" y1="212" x2="532" y2="212" />
        {/* Branch to Telegram + DR */}
        <path d="M 372 268 L 372 332 L 246 332" strokeDasharray="4 4" />
        <path d="M 372 268 L 372 332 L 502 332" strokeDasharray="4 4" />
        {/* Branch into 3 RLS entity vaults */}
        <path d="M 532 212 L 552 212 L 552 138 L 574 138" />
        <line x1="532" y1="212" x2="574" y2="212" />
        <path d="M 532 212 L 552 212 L 552 286 L 574 286" />
      </g>

      {/* Direction arrowheads */}
      <g fill="#cad7e6">
        <polygon points="278,212 270,208 270,216" />
        <polygon points="532,212 524,208 524,216" />
        <polygon points="574,138 567,134 567,142" />
        <polygon points="574,212 567,208 567,216" />
        <polygon points="574,286 567,282 567,290" />
      </g>

      {/* Node 1: Nuxt 3 SPA */}
      <rect
        x="52"
        y="156"
        width="158"
        height="112"
        fill="#11141a"
        stroke="#2c3342"
        strokeWidth="1.2"
      />
      <line x1="52" y1="184" x2="210" y2="184" stroke="#222732" />
      <text x="66" y="174" fill="#7c93b0" fontSize="10" letterSpacing="1.2">
        01 // CLIENT SPA
      </text>
      <text x="66" y="210" fill="#eceef2" fontSize="14" fontWeight="600">
        NUXT 3 / VUE 3
      </text>
      <text x="66" y="232" fill="#9aa3b2" fontSize="10">
        OPENAPI-FETCH · EN/KM
      </text>
      <text x="66" y="250" fill="#636c7c" fontSize="10">
        CMD+K · WBS · DIFF UI
      </text>

      {/* Node 2: Hono OpenAPI Core */}
      <rect
        x="278"
        y="146"
        width="190"
        height="122"
        fill="#13171f"
        stroke="#cad7e6"
        strokeWidth="1.3"
      />
      <line x1="278" y1="176" x2="468" y2="176" stroke="#222732" />
      {/* Single restrained chartreuse signal indicator */}
      <circle cx="452" cy="161" r="4" fill="#c8ff00" />
      <text x="292" y="165" fill="#cad7e6" fontSize="10" letterSpacing="1.2">
        02 // CONTROL PLANE
      </text>
      <text x="292" y="204" fill="#eceef2" fontSize="15" fontWeight="600">
        HONO OPENAPI
      </text>
      <text x="292" y="226" fill="#cad7e6" fontSize="10">
        132 TYPED ROUTES
      </text>
      <text x="292" y="246" fill="#7c93b0" fontSize="10">
        BETTER AUTH · TOTP 2FA
      </text>

      {/* Node 3: PostgreSQL 16 FORCE RLS Vaults */}
      <rect
        x="574"
        y="108"
        width="172"
        height="58"
        fill="#11141a"
        stroke="#2c3342"
      />
      <text x="588" y="132" fill="#eceef2" fontSize="12" fontWeight="600">
        VAULT // ENTITY-01
      </text>
      <text x="588" y="150" fill="#7c93b0" fontSize="10">
        PG16 FORCE RLS · TREASURY
      </text>

      <rect
        x="574"
        y="182"
        width="172"
        height="58"
        fill="#11141a"
        stroke="#2c3342"
      />
      <text x="588" y="206" fill="#eceef2" fontSize="12" fontWeight="600">
        VAULT // ENTITY-02
      </text>
      <text x="588" y="224" fill="#7c93b0" fontSize="10">
        PAYROLL · BANK RECON
      </text>

      <rect
        x="574"
        y="256"
        width="172"
        height="58"
        fill="#11141a"
        stroke="#2c3342"
      />
      <text x="588" y="280" fill="#eceef2" fontSize="12" fontWeight="600">
        VAULT // ENTITY-03
      </text>
      <text x="588" y="298" fill="#7c93b0" fontSize="10">
        BUDGETS · IT RENEWALS
      </text>

      {/* Bottom auxiliary subsystems */}
      <rect
        x="52"
        y="334"
        width="256"
        height="68"
        fill="#0f1218"
        stroke="#222732"
      />
      <text x="68" y="358" fill="#cad7e6" fontSize="11" fontWeight="600">
        TELEGRAM APPROVAL BOT
      </text>
      <text x="68" y="378" fill="#7c93b0" fontSize="10">
        INLINE SIGN-OFF · KH PDF-LIB RECEIPTS
      </text>

      <rect
        x="436"
        y="334"
        width="310"
        height="68"
        fill="#0f1218"
        stroke="#222732"
      />
      <text x="452" y="358" fill="#cad7e6" fontSize="11" fontWeight="600">
        DR ARCHIVE & PGLITE VERIFICATION
      </text>
      <text x="452" y="378" fill="#7c93b0" fontSize="10">
        AES-256 PG_DUMP · 60/60 AUTOMATED TESTS
      </text>
    </g>
  );
}

function CloudPubDiagram() {
  return (
    <g fontFamily="JetBrains Mono, ui-monospace, monospace">
      {/* Main pipeline vectors */}
      <g stroke="#7c93b0" strokeWidth="1.2" fill="none">
        <line x1="196" y1="215" x2="246" y2="215" />
        <line x1="398" y1="215" x2="448" y2="215" />
        {/* Fanout to 4 channels */}
        <path d="M 594 215 L 620 215 L 620 120 L 648 120" />
        <path d="M 594 215 L 620 215 L 620 183 L 648 183" />
        <path d="M 594 215 L 620 215 L 620 247 L 648 247" />
        <path d="M 594 215 L 620 215 L 620 310 L 648 310" />
        {/* Cleanup feedback loop */}
        <path
          d="M 521 278 L 521 368 L 322 368 L 322 278"
          strokeDasharray="5 4"
        />
      </g>

      <g fill="#cad7e6">
        <polygon points="246,215 238,211 238,219" />
        <polygon points="448,215 440,211 440,219" />
        <polygon points="648,120 641,116 641,124" />
        <polygon points="648,183 641,179 641,187" />
        <polygon points="648,247 641,243 641,251" />
        <polygon points="648,310 641,306 641,314" />
      </g>

      {/* Stage 1: Local Control Plane */}
      <rect
        x="46"
        y="152"
        width="150"
        height="126"
        fill="#11141a"
        stroke="#2c3342"
      />
      <text x="60" y="176" fill="#7c93b0" fontSize="10">
        01 // LOCAL HUB
      </text>
      <text x="60" y="204" fill="#eceef2" fontSize="13" fontWeight="600">
        NEXT.JS 15
      </text>
      <text x="60" y="224" fill="#cad7e6" fontSize="10">
        SQLITE WAL DB
      </text>
      <text x="60" y="244" fill="#636c7c" fontSize="10">
        3 BRANDS · APPS
      </text>
      <text x="60" y="260" fill="#636c7c" fontSize="10">
        SCRIPT MATRIX
      </text>

      {/* Stage 2: AES-256-GCM Vault & Staging */}
      <rect
        x="246"
        y="152"
        width="152"
        height="126"
        fill="#13171f"
        stroke="#cad7e6"
        strokeWidth="1.3"
      />
      {/* Single chartreuse signal node */}
      <circle cx="382" cy="168" r="4" fill="#c8ff00" />
      <text x="260" y="176" fill="#cad7e6" fontSize="10">
        02 // VAULT SYNC
      </text>
      <text x="260" y="204" fill="#eceef2" fontSize="13" fontWeight="600">
        AES-256-GCM
      </text>
      <text x="260" y="224" fill="#9aa3b2" fontSize="10">
        OAUTH ENVELOPE
      </text>
      <text x="260" y="244" fill="#7c93b0" fontSize="10">
        SUPABASE QUEUE
      </text>
      <text x="260" y="260" fill="#7c93b0" fontSize="10">
        BLOB STAGING
      </text>

      {/* Stage 3: GitHub Actions Worker */}
      <rect
        x="448"
        y="152"
        width="146"
        height="126"
        fill="#11141a"
        stroke="#2c3342"
      />
      <text x="462" y="176" fill="#7c93b0" fontSize="10">
        03 // $0 RUNNER
      </text>
      <text x="462" y="204" fill="#eceef2" fontSize="13" fontWeight="600">
        GH ACTIONS
      </text>
      <text x="462" y="224" fill="#cad7e6" fontSize="10">
        STAGGERED CRON
      </text>
      <text x="462" y="244" fill="#636c7c" fontSize="10">
        CLOUD-WORKER.MJS
      </text>
      <text x="462" y="260" fill="#636c7c" fontSize="10">
        WIN FALLBACK
      </text>

      {/* 4 Channel Endpoints */}
      {[
        { y: 98, name: 'META GRAPH', sub: 'FB · IG REELS' },
        { y: 161, name: 'TIKTOK API', sub: 'SHORT VIDEO' },
        { y: 225, name: 'YOUTUBE DATA', sub: 'SHORTS + STATS' },
        { y: 288, name: 'TELEGRAM BOT', sub: 'CHANNEL DISPATCH' },
      ].map((ch) => (
        <g key={ch.name}>
          <rect
            x="648"
            y={ch.y}
            width="108"
            height="46"
            fill="#101319"
            stroke="#2c3342"
          />
          <text x="659" y={ch.y + 20} fill="#eceef2" fontSize="11" fontWeight="600">
            {ch.name}
          </text>
          <text x="659" y={ch.y + 36} fill="#7c93b0" fontSize="9">
            {ch.sub}
          </text>
        </g>
      ))}

      {/* Post-publish cleanup annotation */}
      <rect
        x="348"
        y="352"
        width="148"
        height="30"
        fill="#0c0e12"
        stroke="#222732"
      />
      <text
        x="422"
        y="371"
        fill="#9aa3b2"
        fontSize="9.5"
        textAnchor="middle"
      >
        AUTO BLOB PURGE
      </text>
    </g>
  );
}

function MotionDspDiagram() {
  return (
    <g fontFamily="JetBrains Mono, ui-monospace, monospace">
      {/* Frame ruler ticks at top of workspace */}
      <g stroke="#2a3140" strokeWidth="1">
        <line x1="48" y1="92" x2="752" y2="92" />
        {Array.from({ length: 17 }).map((_, idx) => {
          const x = 48 + idx * 44;
          return (
            <line
              key={x}
              x1={x}
              y1={idx % 4 === 0 ? 82 : 87}
              x2={x}
              y2={92}
            />
          );
        })}
      </g>
      <text x="48" y="78" fill="#636c7c" fontSize="9.5">
        F:0000
      </text>
      <text x="224" y="78" fill="#636c7c" fontSize="9.5">
        F:0360
      </text>
      <text x="400" y="78" fill="#636c7c" fontSize="9.5">
        F:0720
      </text>
      <text x="752" y="78" fill="#7c93b0" fontSize="9.5" textAnchor="end">
        60.000 FPS DETERMINISTIC CLOCK
      </text>

      {/* Connector buses */}
      <g stroke="#7c93b0" strokeWidth="1.2" fill="none">
        <line x1="256" y1="168" x2="314" y2="168" />
        <line x1="256" y1="304" x2="314" y2="304" />
        <path d="M 516 168 L 552 168 L 552 236 L 584 236" />
        <path d="M 516 304 L 552 304 L 552 236 L 584 236" />
      </g>

      <g fill="#cad7e6">
        <polygon points="314,168 306,164 306,172" />
        <polygon points="314,304 306,300 306,308" />
        <polygon points="584,236 576,232 576,240" />
      </g>

      {/* Track A: Video / Three.js / HyperFrames */}
      <rect
        x="48"
        y="122"
        width="208"
        height="92"
        fill="#11141a"
        stroke="#2c3342"
      />
      <text x="64" y="146" fill="#7c93b0" fontSize="10">
        TRACK A // VISUAL ENGINE
      </text>
      <text x="64" y="172" fill="#eceef2" fontSize="13" fontWeight="600">
        HYPERFRAMES + THREE.JS
      </text>
      <text x="64" y="194" fill="#9aa3b2" fontSize="10">
        GSAP 3 TIMELINES · 9:16 & 16:9
      </text>

      {/* Track A QA */}
      <rect
        x="314"
        y="122"
        width="202"
        height="92"
        fill="#11141a"
        stroke="#2c3342"
      />
      <text x="330" y="146" fill="#7c93b0" fontSize="10">
        QA GATE // CURSOR HIT
      </text>
      <text x="330" y="172" fill="#eceef2" fontSize="13" fontWeight="600">
        DOM BOUNDING VERIFY
      </text>
      <text x="330" y="194" fill="#cad7e6" fontSize="10">
        0 COORDINATE DRIFT MISSES
      </text>

      {/* Track B: Python Audio DSP */}
      <rect
        x="48"
        y="258"
        width="208"
        height="92"
        fill="#11141a"
        stroke="#2c3342"
      />
      <text x="64" y="282" fill="#7c93b0" fontSize="10">
        TRACK B // AUDIO DSP
      </text>
      <text x="64" y="308" fill="#eceef2" fontSize="13" fontWeight="600">
        NUMPY · SCIPY · SOXR
      </text>
      <text x="64" y="330" fill="#9aa3b2" fontSize="10">
        SFX SYNTH · GEMINI KHMER TTS
      </text>

      {/* Track B Mastering + Waveform */}
      <rect
        x="314"
        y="258"
        width="202"
        height="92"
        fill="#11141a"
        stroke="#2c3342"
      />
      <text x="330" y="282" fill="#7c93b0" fontSize="10">
        MASTERING // FFMPEG
      </text>
      <text x="330" y="306" fill="#eceef2" fontSize="13" fontWeight="600">
        -14 LUFS LOUDNORM
      </text>
      <path
        d="M 330 330 L 344 330 L 350 318 L 356 340 L 362 322 L 368 336 L 374 326 L 382 330 L 396 330 L 402 316 L 408 342 L 414 320 L 420 338 L 426 326 L 434 330 L 456 330 L 462 322 L 468 336 L 474 326 L 484 330 L 500 330"
        fill="none"
        stroke="#7c93b0"
        strokeWidth="1.2"
      />

      {/* Merged Master Outbox */}
      <rect
        x="584"
        y="168"
        width="168"
        height="136"
        fill="#13171f"
        stroke="#cad7e6"
        strokeWidth="1.3"
      />
      {/* Single chartreuse signal marker */}
      <circle cx="736" cy="186" r="4" fill="#c8ff00" />
      <text x="598" y="191" fill="#cad7e6" fontSize="10">
        MASTER OUTBOX
      </text>
      <text x="598" y="224" fill="#eceef2" fontSize="16" fontWeight="600">
        33 FILMS
      </text>
      <text x="598" y="246" fill="#9aa3b2" fontSize="10">
        19 BAYON SAAS ADS
      </text>
      <text x="598" y="264" fill="#9aa3b2" fontSize="10">
        14 TSN KHMER REELS
      </text>
      <text x="598" y="286" fill="#7c93b0" fontSize="9.5">
        SYNC -&gt; SOCIAL HUB
      </text>
    </g>
  );
}

function RadarDiagram() {
  return (
    <g fontFamily="JetBrains Mono, ui-monospace, monospace">
      {/* Concentric radar rings */}
      <g fill="none" stroke="#262e3d" strokeWidth="1">
        <circle cx="310" cy="252" r="150" />
        <circle cx="310" cy="252" r="106" strokeDasharray="4 4" />
        <circle cx="310" cy="252" r="62" />
        <line x1="144" y1="252" x2="476" y2="252" />
        <line x1="310" y1="86" x2="310" y2="418" />
      </g>

      {/* Radar sweep cone */}
      <path
        d="M 310 252 L 310 102 A 150 150 0 0 1 430 162 Z"
        fill="#7c93b0"
        opacity="0.12"
      />
      <line
        x1="310"
        y1="252"
        x2="430"
        y2="162"
        stroke="#cad7e6"
        strokeWidth="1.4"
      />

      {/* Azimuth labels */}
      <text x="310" y="78" fill="#7c93b0" fontSize="10" textAnchor="middle">
        000° N
      </text>
      <text x="484" y="256" fill="#7c93b0" fontSize="10">
        090° E
      </text>
      <text x="310" y="434" fill="#7c93b0" fontSize="10" textAnchor="middle">
        180° S
      </text>
      <text x="136" y="256" fill="#7c93b0" fontSize="10" textAnchor="end">
        270° W
      </text>

      {/* Blips (one active signal node + two peer blips) */}
      <circle cx="310" cy="252" r="4" fill="#eceef2" />
      <circle cx="384" cy="186" r="10" fill="none" stroke="#c8ff00" strokeWidth="1" opacity="0.7" />
      <circle cx="384" cy="186" r="3.5" fill="#c8ff00" />
      <text x="398" y="182" fill="#eceef2" fontSize="9.5">
        PEER-01 [PRECISE]
      </text>

      <circle cx="238" cy="212" r="3.5" fill="#cad7e6" />
      <text x="176" y="200" fill="#9aa3b2" fontSize="9.5">
        PEER-02 [GHOST]
      </text>

      <circle cx="358" cy="316" r="3.5" fill="#7c93b0" />
      <text x="368" y="328" fill="#7c93b0" fontSize="9.5">
        PEER-03 [78% BAT]
      </text>

      {/* Right telemetry readout card */}
      <rect
        x="530"
        y="126"
        width="222"
        height="244"
        fill="#11141a"
        stroke="#2c3342"
      />
      <line x1="530" y1="158" x2="752" y2="158" stroke="#222732" />
      <text x="546" y="146" fill="#cad7e6" fontSize="10" letterSpacing="1.2">
        TELEMETRY // LIVE BUS
      </text>
      <text x="546" y="188" fill="#eceef2" fontSize="13" fontWeight="600">
        SUPABASE REALTIME
      </text>
      <text x="546" y="210" fill="#9aa3b2" fontSize="10">
        7 POSTGRES RLS MIGRATIONS
      </text>
      <text x="546" y="238" fill="#7c93b0" fontSize="10">
        CHANNEL: GEO + 1:1 CHAT
      </text>
      <text x="546" y="258" fill="#7c93b0" fontSize="10">
        PUSH: DENO EDGE VAPID
      </text>
      <text x="546" y="278" fill="#7c93b0" fontSize="10">
        PRIVACY: GHOST / PRECISE
      </text>
      <line x1="546" y1="302" x2="736" y2="302" stroke="#222732" />
      <text x="546" y="328" fill="#cad7e6" fontSize="10">
        11.5564° N · 104.9282° E
      </text>
      <text x="546" y="348" fill="#636c7c" fontSize="9.5">
        LEAFLET CRT ENGINE · PWA
      </text>
    </g>
  );
}
