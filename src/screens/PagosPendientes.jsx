import { useState } from 'react'
import { img } from '../assets'
import { Icon, Title } from '../components/ui'
import Header from '../components/Header'
import TabBar from '../components/TabBar'

const ESTADO = {
  'Sin cubrir': 'bg-red-soft text-red',
  Programado: 'bg-green-soft text-green',
  'En aprobación': 'bg-line text-ink-2',
}

const PAGOS = [
  { mes: 'Enero', code: 'USD', name: 'Proveedor EE. UU.', meta: '20 ene · USD 40.000', value: '$ 145,6 M', estado: 'Sin cubrir', target: true },
  { mes: 'Enero', code: 'JPY', name: 'Proveedor Japón', meta: '28 ene · ¥ 5.000.000', value: '$ 117,5 M', estado: 'Programado' },
  { mes: 'Febrero', code: 'EUR', name: 'Proveedor Alemania', meta: '05 feb · EUR 30.000', value: '$ 126,3 M', estado: 'En aprobación' },
  { mes: 'Febrero', code: 'USD', name: 'Proveedor EE. UU.', meta: '15 feb · USD 80.000', value: '$ 291,2 M', estado: 'Sin cubrir' },
]

const FILTROS = ['Todos', 'USD', 'EUR', 'JPY']

// 01b Pagos pendientes (node 213:990)
// `programado`: the 20 ene USD payment was covered with a target-rate purchase.
export default function PagosPendientes({ onBack, onPagar, onInicio, programado }) {
  const [filtro, setFiltro] = useState('Todos')
  const pagos = PAGOS.map((p) => (p.target && programado ? { ...p, estado: 'Programado', target: false } : p))
  const visibles = pagos.filter((p) => filtro === 'Todos' || p.code === filtro)
  const meses = [...new Set(visibles.map((p) => p.mes))]

  return (
    <div className="flex h-full flex-col bg-bg">
      <Header onBack={onBack} />
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col items-start gap-[14px] overflow-y-auto px-5 pb-4">
        <Title eyebrow="Mis divisas">Pagos pendientes</Title>

        {/* Total card */}
        <div className="w-[350px] shrink-0 animate-rise overflow-clip rounded-[16px] shadow-[0px_4px_9.6px_0px_#00000008]">
          <div className="flex h-[49px] items-center gap-[2px] rounded-t-[16px] bg-ink pl-[17px]">
            <img alt="" src={img.totalIcon} className="h-[18px] w-[25px]" />
            <p className="trim text-[14px] leading-[23px] text-white">Total por pagar</p>
          </div>
          <div className="flex h-[115px] flex-col items-start gap-[6px] rounded-b-[16px] bg-white px-[18px] py-4">
            <p className="whitespace-nowrap text-[28px] font-bold leading-normal text-ink">$ 680.600.000</p>
            <div className="flex w-full items-start overflow-clip rounded-full bg-[#ffffff33]">
              <div className="h-2 w-[113px] origin-left animate-[grow_0.9s_cubic-bezier(0.22,1,0.36,1)_0.2s_both] rounded-[4px] bg-yellow" />
            </div>
            <div className="flex w-full items-center justify-between pt-[2px]">
              <p className="trim whitespace-nowrap text-[14px] leading-[23px] text-ink">Tu saldo cubre el 36%</p>
              <div className="relative h-[27px] w-[167px] rounded-full bg-yellow">
                <p className="trim absolute top-2 left-[10px] h-3 w-[147px] text-[14px] leading-[23px] text-ink">+$5,5 M vs. presupuesto</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full items-start gap-2">
          {FILTROS.map((f) => (
            <button
              key={f}
              onClick={() => setFiltro(f)}
              className={`rounded-full border px-4 py-[7px] transition ${
                filtro === f ? 'border-ink bg-ink text-white' : 'border-line-2 bg-white text-ink'
              }`}
            >
              <span className="trim block whitespace-nowrap text-[14px] leading-[23px]">{f}</span>
            </button>
          ))}
        </div>

        {meses.map((mes) => (
          <div key={mes} className="flex w-full flex-col gap-[14px]">
            {mes === 'Enero' ? (
              <p className="text-[16px] leading-[26px] text-ink">Enero</p>
            ) : (
              <p className="font-open text-[15px] font-bold leading-normal text-ink">{mes}</p>
            )}
            <div className="flex w-full flex-col items-start overflow-clip rounded-[16px] bg-white px-[14px] py-[2px] shadow-card">
              {visibles
                .filter((p) => p.mes === mes)
                .map((p, i) => (
                  <div key={p.meta} className="w-full">
                    {i > 0 && <div className="h-px w-full bg-line" />}
                    <button
                      onClick={p.target ? onPagar : undefined}
                      className={`flex w-full items-center gap-3 py-3 ${p.target ? 'rounded-lg transition active:bg-bg' : 'cursor-default'}`}
                    >
                      <div className="flex justify-center rounded-[10px] bg-line px-[7px] py-2">
                        <p className="text-[12px] font-bold leading-normal text-ink">{p.code}</p>
                      </div>
                      <div className="flex min-w-px flex-1 flex-col items-start gap-px whitespace-nowrap">
                        <p className="text-[16px] leading-[24px] text-ink">{p.name}</p>
                        <p className="trim text-[14px] leading-[23px] text-ink-2">{p.meta}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <p className="whitespace-nowrap text-[16px] font-bold leading-[24px] text-ink">{p.value}</p>
                        <div className={`rounded-full px-2 py-[2px] ${ESTADO[p.estado]}`}>
                          <p className="whitespace-nowrap text-[12px] leading-normal">{p.estado}</p>
                        </div>
                      </div>
                    </button>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex w-full shrink-0 flex-col items-start bg-white px-5 py-[14px]">
        <button className="flex w-full items-center justify-center gap-[6px] rounded-full border border-ink bg-white px-4 py-[13px]">
          <Icon src={img.icPlus} size={20} />
          <span className="text-[16px] leading-[26px] text-ink">Agregar pago</span>
        </button>
      </div>
      <TabBar active="divisas" onInicio={onInicio} />
    </div>
  )
}
