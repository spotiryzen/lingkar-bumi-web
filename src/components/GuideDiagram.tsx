import { GuideDiagramType } from '../types';

interface GuideDiagramProps {
  type: GuideDiagramType;
}

export function GuideDiagram({ type }: GuideDiagramProps) {
  switch (type) {
    case 'hydroponic-jerrycan':
      return (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label="Diagram potongan modul hidroponik sistem sumbu dari jerigen 5L"
          className="h-full w-full"
        >
          {/* Subtle architectural grid */}
          <path
            d="M0 30 H360 M0 75 H360 M0 120 H360 M90 0 V150 M180 0 V150 M270 0 V150"
            stroke="#D5CFC3"
            strokeWidth="0.6"
            strokeDasharray="2 3"
          />
          {/* Jerrycan horizontal body */}
          <rect
            x="55"
            y="54"
            width="235"
            height="72"
            rx="4"
            fill="#F6F4EF"
            stroke="#1A1A18"
            strokeWidth="1.4"
          />
          {/* Jerrycan spout right side */}
          <path
            d="M290 74 H306 V92 H290"
            fill="#ECE8DF"
            stroke="#1A1A18"
            strokeWidth="1.4"
          />
          {/* Nutrient water level */}
          <rect x="57" y="88" width="231" height="36" fill="#2D4F3E" fillOpacity="0.14" />
          <line
            x1="57"
            y1="88"
            x2="288"
            y2="88"
            stroke="#2D4F3E"
            strokeWidth="1.2"
            strokeDasharray="5 3"
          />
          {/* 3 Netpots + plants + wicks */}
          {[105, 172, 239].map((cx) => (
            <g key={cx}>
              {/* Capillary wick */}
              <path
                d={`M${cx} 68 Q${cx - 5} 92 ${cx + 2} 118`}
                fill="none"
                stroke="#B85D3B"
                strokeWidth="1.8"
              />
              {/* Netpot */}
              <polygon
                points={`${cx - 14},54 ${cx + 14},54 ${cx + 10},70 ${cx - 10},70`}
                fill="#ECE8DF"
                stroke="#1A1A18"
                strokeWidth="1.2"
              />
              {/* Botanical sprout */}
              <path
                d={`M${cx} 54 C${cx - 2} 42 ${cx - 12} 34 ${cx - 16} 28 C${cx - 6} 30 ${cx - 1} 38 ${cx} 45`}
                fill="none"
                stroke="#2D4F3E"
                strokeWidth="1.5"
              />
              <path
                d={`M${cx} 54 C${cx + 2} 40 ${cx + 12} 32 ${cx + 17} 26 C${cx + 7} 28 ${cx + 1} 37 ${cx} 44`}
                fill="none"
                stroke="#2D4F3E"
                strokeWidth="1.5"
              />
            </g>
          ))}
          {/* Technical callouts */}
          <text x="58" y="141" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#5A5D52">
            HDPE 5L · AIR NUTRISI AB MIX
          </text>
          <text x="232" y="141" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#B85D3B">
            SUMBU FLANEL
          </text>
        </svg>
      );

    case 'bokashi-apartment':
      return (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label="Diagram penampang lapisan fermentasi komposter Bokashi kedap udara"
          className="h-full w-full"
        >
          <path
            d="M0 30 H360 M0 75 H360 M0 120 H360 M90 0 V150 M180 0 V150 M270 0 V150"
            stroke="#D5CFC3"
            strokeWidth="0.6"
            strokeDasharray="2 3"
          />
          {/* Bucket silhouette */}
          <rect
            x="118"
            y="24"
            width="112"
            height="104"
            fill="#F6F4EF"
            stroke="#1A1A18"
            strokeWidth="1.4"
          />
          {/* Airtight lid */}
          <rect
            x="112"
            y="18"
            width="124"
            height="8"
            fill="#2D4F3E"
            stroke="#1A1A18"
            strokeWidth="1.2"
          />
          {/* Fermenting organic layers */}
          <rect x="120" y="34" width="108" height="22" fill="#ECE8DF" />
          <line x1="120" y1="56" x2="228" y2="56" stroke="#B85D3B" strokeWidth="2" strokeDasharray="3 2" />
          <rect x="120" y="58" width="108" height="22" fill="#ECE8DF" />
          <line x1="120" y1="80" x2="228" y2="80" stroke="#B85D3B" strokeWidth="2" strokeDasharray="3 2" />
          <rect x="120" y="82" width="108" height="18" fill="#ECE8DF" />
          {/* Perforated strainer */}
          <line x1="120" y1="102" x2="228" y2="102" stroke="#1A1A18" strokeWidth="1.4" strokeDasharray="4 3" />
          {/* Liquid leachate chamber */}
          <rect x="120" y="104" width="108" height="22" fill="#2D4F3E" fillOpacity="0.18" />
          {/* Spigot tap */}
          <path
            d="M230 112 H250 V120 M242 107 V112"
            fill="none"
            stroke="#1A1A18"
            strokeWidth="1.5"
          />
          {/* Callout lines */}
          <line x1="230" y1="45" x2="262" y2="45" stroke="#5A5D52" strokeWidth="0.9" />
          <text x="266" y="48" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#1A1A18">
            SISA DAPUR
          </text>
          <line x1="230" y1="68" x2="262" y2="68" stroke="#B85D3B" strokeWidth="0.9" />
          <text x="266" y="71" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#B85D3B">
            DEDAK EM4
          </text>
          <line x1="254" y1="116" x2="266" y2="116" stroke="#2D4F3E" strokeWidth="0.9" />
          <text x="270" y="119" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#2D4F3E">
            AIR LINDI
          </text>
          <text x="24" y="25" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#5A5D52">
            KEDAP UDARA
          </text>
          <line x1="92" y1="22" x2="110" y2="22" stroke="#5A5D52" strokeWidth="0.9" />
        </svg>
      );

    case 'woven-tote':
      return (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label="Diagram pola jahitan kain perca tenun dan alas denim untuk tote bag"
          className="h-full w-full"
        >
          <path
            d="M0 30 H360 M0 75 H360 M0 120 H360 M90 0 V150 M180 0 V150 M270 0 V150"
            stroke="#D5CFC3"
            strokeWidth="0.6"
            strokeDasharray="2 3"
          />
          {/* Handles */}
          <path
            d="M142 46 V26 C142 16 218 16 218 26 V46"
            fill="none"
            stroke="#1A1A18"
            strokeWidth="2"
          />
          {/* Tote body */}
          <rect
            x="116"
            y="46"
            width="128"
            height="86"
            fill="#F6F4EF"
            stroke="#1A1A18"
            strokeWidth="1.4"
          />
          {/* Patchwork panel divisions */}
          <rect x="116" y="46" width="64" height="46" fill="#2D4F3E" fillOpacity="0.14" stroke="#1A1A18" strokeWidth="1" />
          <rect x="180" y="46" width="64" height="46" fill="#B85D3B" fillOpacity="0.14" stroke="#1A1A18" strokeWidth="1" />
          {/* Denim heavy base */}
          <rect x="116" y="92" width="128" height="40" fill="#1A1A18" fillOpacity="0.1" stroke="#1A1A18" strokeWidth="1.2" />
          {/* Box-X Stitch reinforcement markers */}
          {[142, 218].map((x) => (
            <g key={x}>
              <rect x={x - 6} y="48" width="12" height="12" fill="none" stroke="#B85D3B" strokeWidth="1.1" />
              <line x1={x - 6} y1="48" x2={x + 6} y2="60" stroke="#B85D3B" strokeWidth="0.9" />
              <line x1={x + 6} y1="48" x2={x - 6} y2="60" stroke="#B85D3B" strokeWidth="0.9" />
            </g>
          ))}
          {/* Dimension guide */}
          <line x1="116" y1="141" x2="244" y2="141" stroke="#5A5D52" strokeWidth="0.9" />
          <text x="157" y="140" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#5A5D52">
            38 × 42 CM
          </text>
          <text x="256" y="56" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#B85D3B">
            JAHITAN BOX-X
          </text>
          <text x="256" y="114" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#1A1A18">
            ALAS DENIM 10CM
          </text>
        </svg>
      );

    case 'bathroom-audit':
      return (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label="Skema alur audit sampah kamar mandi 15 menit menuju sistem isi ulang"
          className="h-full w-full"
        >
          <path
            d="M0 30 H360 M0 75 H360 M0 120 H360 M90 0 V150 M180 0 V150 M270 0 V150"
            stroke="#D5CFC3"
            strokeWidth="0.6"
            strokeDasharray="2 3"
          />
          {/* Step boxes connected horizontally */}
          {[
            { x: 24, label: '01', title: 'PILAH', sub: '0–5 MNT', fill: '#F6F4EF' },
            { x: 108, label: '02', title: 'HABISKAN', sub: '5–9 MNT', fill: '#F6F4EF' },
            { x: 192, label: '03', title: 'REFILL', sub: '9–12 MNT', fill: '#2D4F3E' },
            { x: 276, label: '04', title: 'SETOR', sub: '12–15 MNT', fill: '#F6F4EF' },
          ].map((node, idx) => {
            const isAccent = node.fill === '#2D4F3E';
            return (
              <g key={node.label}>
                <rect
                  x={node.x}
                  y="44"
                  width="64"
                  height="64"
                  fill={node.fill}
                  stroke="#1A1A18"
                  strokeWidth="1.2"
                />
                <text
                  x={node.x + 8}
                  y="60"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isAccent ? '#ECE8DF' : '#B85D3B'}
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 8}
                  y="81"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isAccent ? '#F6F4EF' : '#1A1A18'}
                >
                  {node.title}
                </text>
                <text
                  x={node.x + 8}
                  y="97"
                  fontSize="7.5"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isAccent ? '#D5CFC3' : '#5A5D52'}
                >
                  {node.sub}
                </text>
                {idx < 3 && (
                  <path
                    d={`M${node.x + 64} 76 H${node.x + 84} M${node.x + 79} 72 L${node.x + 84} 76 L${node.x + 79} 80`}
                    fill="none"
                    stroke="#1A1A18"
                    strokeWidth="1.2"
                  />
                )}
              </g>
            );
          })}
          <text x="24" y="132" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#5A5D52">
            TARGET: REDUKSI 24–36 BOTOL PLASTIK SEKALI PAKAI / TAHUN
          </text>
        </svg>
      );
  }
}
