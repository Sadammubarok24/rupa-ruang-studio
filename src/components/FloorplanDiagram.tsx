interface FloorplanDiagramProps {
  projectSlug: string
  buildingAreaSqm: number
  landAreaSqm?: number
}

export function FloorplanDiagram({
  projectSlug,
  buildingAreaSqm,
  landAreaSqm,
}: FloorplanDiagramProps) {
  const isVilla = projectSlug.includes('villa')

  return (
    <div className="bg-[#FAF8F4] border border-[#DDD5C7] p-6 sm:p-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EAE3D7] pb-4">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9E5338]">
            Skema Zonasi &amp; Iklim Pasif
          </p>
          <h3 className="font-serif text-2xl text-[#1C1A17] mt-1">
            {isVilla
              ? 'Orientasi Lembah & Aliran Angin Kontur'
              : 'Diagram Ventilasi Silang & Kolam Refleksi'}
          </h3>
        </div>
        <div className="font-mono text-xs text-[#5C554C] flex items-center gap-4">
          {landAreaSqm && <span>LT {landAreaSqm} m²</span>}
          <span>LB {buildingAreaSqm} m²</span>
        </div>
      </div>

      <div className="bg-[#F6F3EC] border border-[#E5DEC9] p-4 sm:p-6">
        <svg
          viewBox="0 0 640 310"
          className="w-full h-auto"
          role="img"
          aria-label="Diagram zonasi ruang dan ventilasi pasif arsitektur"
        >
          {/* Site outline */}
          <rect
            x="24"
            y="20"
            width="592"
            height="270"
            fill="#FAF8F4"
            stroke="#1C1A17"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />

          {/* Water / Pool zone */}
          <rect
            x="44"
            y={isVilla ? '44' : '176'}
            width={isVilla ? '204' : '236'}
            height={isVilla ? '222' : '94'}
            fill="#D8E3DD"
            stroke="#354539"
            strokeWidth="1.2"
          />

          {/* Main Living Pavilion */}
          <rect
            x={isVilla ? '268' : '44'}
            y="44"
            width={isVilla ? '194' : '312'}
            height={isVilla ? '124' : '112'}
            fill="#EDE7DC"
            stroke="#1C1A17"
            strokeWidth="1.5"
          />

          {/* Private / Inner Court Zone */}
          <rect
            x={isVilla ? '268' : '376'}
            y={isVilla ? '188' : '44'}
            width={isVilla ? '328' : '220'}
            height={isVilla ? '78' : '226'}
            fill="#F3ECE1"
            stroke="#9E5338"
            strokeWidth="1.5"
          />

          {/* Service / Foyer wing */}
          {isVilla ? (
            <rect
              x="478"
              y="44"
              width="118"
              height="124"
              fill="#FAF8F4"
              stroke="#7B7367"
              strokeWidth="1.2"
            />
          ) : (
            <rect
              x="296"
              y="176"
              width="60"
              height="94"
              fill="#FAF8F4"
              stroke="#7B7367"
              strokeWidth="1.2"
            />
          )}

          {/* Passive airflow curves routed cleanly along corridor channels (never crossing text labels) */}
          {isVilla ? (
            <>
              <path
                d="M 105 92 C 165 76, 215 72, 260 72"
                fill="none"
                stroke="#354539"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <polygon points="264,72 254,67 254,77" fill="#354539" />

              <path
                d="M 105 225 C 165 210, 215 206, 260 206"
                fill="none"
                stroke="#354539"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <polygon points="264,206 254,201 254,211" fill="#354539" />
            </>
          ) : (
            <>
              <path
                d="M 162 192 C 162 162, 162 152, 162 132"
                fill="none"
                stroke="#354539"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <polygon points="162,126 157,136 167,136" fill="#354539" />

              <path
                d="M 336 100 C 354 100, 366 100, 392 100"
                fill="none"
                stroke="#354539"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <polygon points="398,100 388,95 388,105" fill="#354539" />

              <path
                d="M 272 192 C 325 166, 368 166, 405 166"
                fill="none"
                stroke="#354539"
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              <polygon points="411,166 401,161 401,171" fill="#354539" />
            </>
          )}

          {/* Labels positioned cleanly away from airflow lines */}
          <text
            x={isVilla ? '146' : '162'}
            y={isVilla ? '152' : '226'}
            textAnchor="middle"
            className="fill-[#354539]"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            {isVilla ? 'INFINITY POOL' : 'KOLAM REFLEKSI'}
          </text>
          <text
            x={isVilla ? '146' : '162'}
            y={isVilla ? '170' : '244'}
            textAnchor="middle"
            className="fill-[#5C554C]"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {isVilla ? 'Lembah Sayan (Barat)' : 'Pendingin Mikroklimat'}
          </text>

          <text
            x={isVilla ? '365' : '200'}
            y={isVilla ? '108' : '90'}
            textAnchor="middle"
            className="fill-[#1C1A17]"
            fontSize="12"
            fontFamily="JetBrains Mono, monospace"
          >
            {isVilla ? 'PAVILIUN LIVING' : 'DOUBLE-HEIGHT LIVING'}
          </text>
          <text
            x={isVilla ? '365' : '200'}
            y={isVilla ? '126' : '108'}
            textAnchor="middle"
            className="fill-[#5C554C]"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {isVilla ? 'Bukaan Lipat Penuh' : 'Kisi Jati · Ventilasi Silang'}
          </text>

          <text
            x={isVilla ? '432' : '486'}
            y={isVilla ? '224' : '136'}
            textAnchor="middle"
            className="fill-[#9E5338]"
            fontSize="11.5"
            fontFamily="JetBrains Mono, monospace"
          >
            {isVilla ? '3 SUITE PRIVAT & TAMAN MANDI' : 'INNER COURT & PRIVAT'}
          </text>
          <text
            x={isVilla ? '432' : '486'}
            y={isVilla ? '242' : '154'}
            textAnchor="middle"
            className="fill-[#5C554C]"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {isVilla ? 'Mengikuti Elevasi Kontur Alami' : 'Taman Dalam & Kamar Lt. 2'}
          </text>

          {isVilla ? (
            <text
              x="537"
              y="110"
              textAnchor="middle"
              className="fill-[#5C554C]"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              SERVIS &amp; AKSES
            </text>
          ) : (
            <text
              x="326"
              y="228"
              textAnchor="middle"
              className="fill-[#5C554C]"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              FOYER
            </text>
          )}

          {/* North Compass */}
          <g transform="translate(576, 250)">
            <circle cx="0" cy="0" r="14" fill="#FAF8F4" stroke="#1C1A17" strokeWidth="1" />
            <path d="M0 -9 L3.5 3 L0 0.5 L-3.5 3 Z" fill="#9E5338" />
            <text
              x="0"
              y="10"
              textAnchor="middle"
              fontSize="7"
              fontFamily="JetBrains Mono, monospace"
              className="fill-[#1C1A17]"
            >
              U
            </text>
          </g>
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-6 text-xs text-[#5C554C]">
        <span className="inline-flex items-center gap-2">
          <span className="w-3 h-3 bg-[#D8E3DD] border border-[#354539]" />
          Zona Air &amp; Pendingin Pasif
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-3 h-3 bg-[#EDE7DC] border border-[#1C1A17]" />
          Ruang Komunal Terbuka
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-3 h-3 bg-[#F3ECE1] border border-[#9E5338]" />
          Zona Privat &amp; Taman Dalam
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="w-5 border-t-2 border-dashed border-[#354539]" />
          Arah Aliran Udara Silang
        </span>
      </div>
    </div>
  )
}
