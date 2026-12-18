import { img } from '../assets'
import { Deco, Icon, LogoMark } from '../components/ui'
import TabBar from '../components/TabBar'

const MONEDAS = [
  { code: 'USD', name: 'Dólar', chip: '#f2cedba6', price: '$ 3.640', trend: 'Sube 2,0% esta semana', impact: 'Impacto: $4,8 M más', up: true, h: 146 },
  { code: 'EUR', name: 'Euro', chip: '#e8deff', price: '$ 4.210', trend: 'Baja 0,4% esta semana', impact: 'Impacto: $6 M más', up: false, h: 147 },
  { code: 'JPY', name: 'Yen', chip: '#ededef', price: '$ 2.350', trend: 'Baja 0,4% esta semana', debt: 'Debes JPY 120.000', impact: 'Impacto: $6 M más', up: false },
]

const ACCIONES = [
  { label: 'Comprar', icon: img.icCart, buy: true },
  { label: 'Vender', icon: img.icSell },
  { label: 'Programar', icon: img.icTarget },
  { label: 'Simular', icon: img.icSliders },
]

function Indicador() {
  return (
    <div className="flex w-full items-center justify-center gap-[6px]">
      <div className="h-[6px] w-[28px] rounded-[3px] bg-ink" />
      <Icon src={img.dot} size={6} />
    </div>
  )
}

// 01 Mis divisas (node 205:215)
export default function MisDivisas({ onPendientes, onComprar }) {
  return (
    <div className="flex h-full flex-col">
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto bg-[#fafafa]">
        {/* Header */}
        <div className="relative flex w-full flex-col items-start gap-3 overflow-clip bg-ink px-5 pt-6 pb-7">
          <div className="flex w-full items-center justify-between">
            <div className="flex items-center gap-[6px]">
              <LogoMark src={img.logoWhite} w={21} h={19} />
              <p className="font-open text-[18px] font-bold leading-normal text-white">Bancolombia</p>
            </div>
            <div className="flex items-center gap-4">
              <Icon src={img.icBell} />
              <Icon src={img.icHelpWhite} />
              <Icon src={img.icLogout} />
            </div>
          </div>
          <div className="relative flex h-[50px] w-full flex-col items-start gap-[2px]">
            <div className="flex items-center gap-[6px]">
              <p className="text-[24px] font-bold leading-normal text-white">Hola, Carolina</p>
              <Icon src={img.icChevronWhite} size={20} />
            </div>
            <p className="trim text-[14px] leading-[23px] text-line-2">Importadora Andina S.A.S.</p>
            <Deco src={img.deco1} left={212} top={12} boxW={72.155} boxH={44.584} w={68.011} h={24.127} rotate={18.63} inset="-14.51% -5.15%" />
          </div>
          <Deco src={img.deco2} left={211} top={44.16} boxW={128.953} boxH={98.062} w={118.094} h={51.981} rotate={25.71} inset="-7.7% -3.39%" />
          <Deco src={img.deco3} left={356} top={58} boxW={79.409} boxH={106.329} w={100} h={38.002} rotate={62.88} inset="-19.74% -7.5%" />
          <Deco src={img.deco4} left={316} top={87} boxW={33.709} boxH={37.223} w={30} h={34} rotate={-6.6} inset="-14.71% -16.67%" />
          <Deco src={img.deco5} left={367.92} top={111.18} boxW={32.166} boxH={27.638} w={28} h={22} rotate={-12.75} inset="-15.91% -12.5%" />
        </div>

        {/* Contenido */}
        <div className="relative flex w-full flex-col items-start gap-[23px] bg-[#fafafa] px-5 pt-4 pb-7">
          <div className="flex w-full animate-rise flex-col items-start gap-[2px] rounded-[16px] bg-white p-4 shadow-card">
            <div className="flex w-full items-center justify-between">
              <p className="text-[17px] leading-[28px] text-ink">Cuenta Corriente</p>
              <Icon src={img.icChevronRight} size={20} />
            </div>
            <p className="trim text-[14px] leading-[23px] text-ink-2">Corriente 123 - 456789 - 00</p>
            <div className="flex h-[79px] w-full flex-col items-end pt-2 pb-3 whitespace-nowrap">
              <p className="trim text-[14px] leading-[23px] text-ink-2">Saldo disponible</p>
              <p className="text-[24px] font-bold leading-normal text-ink">$ 245.380.120</p>
            </div>
          </div>

          <Indicador />

          <div className="relative flex w-full animate-rise flex-col items-center justify-center gap-2 overflow-clip rounded-[16px] bg-white p-4 shadow-card [animation-delay:80ms]">
            <div className="flex w-full items-center gap-3">
              <div className="flex items-start rounded-full bg-[#f6defb] p-2">
                <Icon src={img.icGlobe} size={20} />
              </div>
              <p className="min-w-px flex-1 text-[16px] leading-[26px] text-ink">Divisas: el dólar subió 2%</p>
              <Icon src={img.icClose} size={20} />
            </div>
            <p className="trim w-[222px] text-[14px] leading-[19px] text-ink-2">
              Tu pago del 20 de enero cuesta más de lo planeado.
            </p>
            <div className="flex h-[50px] w-[242px] items-start justify-end pt-1">
              <div className="flex h-[39px] w-[138px] flex-col items-start gap-[2px] whitespace-nowrap">
                <p className="text-[17px] leading-[28px] text-ink">$ 1.600.000 más</p>
                <p className="trim text-[11px] leading-[23px] text-ink-2">Frente a tu presupuesto</p>
              </div>
              <button
                onClick={onComprar}
                className="flex w-[95px] items-start rounded-full bg-ink px-4 py-[9px] transition active:scale-95"
              >
                <span className="trim whitespace-nowrap text-[12px] leading-[23px] text-white">Ver opciones</span>
              </button>
            </div>
            <Deco src={img.deco6} left={-14.03} top={136.88} boxW={60.222} boxH={68.823} w={68.011} h={24.127} rotate={52.97} inset="-14.51% -5.15%" />
            <Deco src={img.deco4} left={-10} top={128} boxW={33.709} boxH={37.223} w={30} h={34} rotate={-6.6} inset="-14.71% -16.67%" />
          </div>

          <div className="flex w-full items-center justify-between whitespace-nowrap">
            <p className="text-[17px] leading-[28px] text-ink">Tus monedas</p>
            <p className="text-[10px] leading-[26px] text-ink-2">Desliza para ver más</p>
          </div>

          <div className="no-scrollbar -mx-5 flex w-[calc(100%+40px)] snap-x snap-mandatory items-start gap-3 overflow-x-auto px-5 pb-2">
            {MONEDAS.map((m) => (
              <div key={m.code} style={{ height: m.h }} className="flex w-[250px] shrink-0 snap-start flex-col items-start gap-1 overflow-clip rounded-[16px] bg-white p-4 shadow-card">
                <div className="flex items-center gap-2">
                  <div className="rounded-[6px] px-2 py-[2px]" style={{ background: m.chip }}>
                    <p className="text-[12px] leading-normal text-ink">{m.code}</p>
                  </div>
                  <p className="trim text-[14px] leading-[23px] text-ink-2">{m.name}</p>
                </div>
                <p className="whitespace-nowrap text-[28px] font-bold leading-normal text-ink">{m.price}</p>
                <p className={`trim h-[14px] w-[142px] text-[14px] leading-[23px] ${m.up ? 'text-red' : 'text-green'}`}>{m.trend}</p>
                <div className="flex w-full flex-col items-start gap-3 pt-[7px]">
                  <div className="h-px w-full bg-line" />
                  {m.debt ? (
                    <div className="flex h-[31px] flex-col items-start gap-1 text-[14px] leading-[23px]">
                      <p className="trim h-4 w-[120px] text-ink-2">{m.debt}</p>
                      <p className="trim whitespace-nowrap text-green">{m.impact}</p>
                    </div>
                  ) : (
                    <div className="flex h-[31px] flex-col items-start">
                      <p className="trim whitespace-nowrap text-[14px] leading-[23px] text-ink">{m.impact}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div className="flex w-[306px] shrink-0 snap-start flex-col items-start gap-3 pr-5">
              <p className="font-fustat text-[17px] font-semibold leading-[28px] text-[#191c3c]">Tasa de conversión</p>
              <div className="flex w-full items-end gap-[25px]">
                <div className="flex items-center gap-[6px]">
                  <img alt="" src={img.usdcCoin} width={41} height={41} className="size-[41px]" />
                  <div className="flex w-[52px] flex-col items-start font-fustat text-[10px]">
                    <p className="-mb-[9px] leading-[26px] text-[#727272]">USDc/COP</p>
                    <p className="leading-[26px] text-[#15813e]">Subió +15%</p>
                  </div>
                </div>
                <div className="flex items-center gap-[14px] font-fustat">
                  {[['$3.200', 'Venta'], ['$3.100', 'Compra']].map(([v, l]) => (
                    <div key={l} className="flex w-[84px] flex-col items-start">
                      <p className="trim text-[14px] leading-[23px] text-[#191c3c]">{v}</p>
                      <p className="text-[10px] leading-[26px] text-[#727272]">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
              <img alt="" src={img.scroll} className="h-1 w-[30px]" />
            </div>
          </div>

          <Indicador />

          <div className="flex h-[80px] w-full items-start gap-[10px]">
            {ACCIONES.map((a) => (
              <button
                key={a.label}
                onClick={a.buy ? onComprar : undefined}
                className="flex min-w-px flex-1 flex-col items-center gap-[6px] overflow-clip rounded-[12px] bg-white px-[6px] py-3 shadow-card transition active:scale-95"
              >
                <Icon src={a.icon} size={26} />
                <span className="w-full text-center text-[12px] leading-normal text-ink">{a.label}</span>
              </button>
            ))}
          </div>

          <p className="whitespace-nowrap text-[16px] leading-[26px] text-ink">Entiende el mercado</p>

          <div className="flex w-full items-stretch gap-3">
            {[
              { icon: img.icDoc, t: '¿Por qué subió el dólar esta semana?', m: 'Lectura · 1 min' },
              { icon: img.icPlay, t: 'Qué es un forward y cuándo te sirve', m: 'Video · 2 min' },
            ].map((p) => (
              <div key={p.t} className="flex min-w-px flex-1 flex-col items-start gap-2 overflow-clip rounded-[16px] bg-white p-[14px] shadow-card">
                <div className="flex items-start rounded-full bg-yellow p-[7px]">
                  <Icon src={p.icon} size={18} />
                </div>
                <p className="font-open text-[14px] font-semibold leading-normal text-ink">{p.t}</p>
                <p className="whitespace-nowrap font-open text-[12px] leading-normal text-ink-2">{p.m}</p>
              </div>
            ))}
          </div>

          <button
            onClick={onPendientes}
            className="absolute top-[140px] left-[91px] flex h-[37px] w-[208px] items-center justify-center rounded-full bg-yellow px-4 py-[10px] transition hover:brightness-95 active:scale-95"
          >
            <span className="trim whitespace-nowrap text-[14px] leading-[23px] text-ink">Ver pagos pendientes</span>
          </button>
        </div>
      </div>
      <TabBar active="inicio" />
    </div>
  )
}
