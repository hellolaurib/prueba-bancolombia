import { useEffect, useState } from 'react'
import { img } from '../assets'
import { BottomBar, Icon, PrimaryButton, SecondaryButton } from '../components/ui'
import Header from '../components/Header'

const RESERVA_S = 30

// 04 Aprobación (Andrés) (node 213:784). The rate is reserved for 0:30,
// so the timer counts down live.
export default function Aprobacion({ onBack, onAprobar, onRechazar }) {
  const [left, setLeft] = useState(RESERVA_S)
  const [aprobando, setAprobando] = useState(false)

  useEffect(() => {
    if (left <= 0) return
    const t = setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [left])

  const aprobar = () => {
    setAprobando(true)
    setTimeout(onAprobar, 900)
  }

  const timer = `0:${String(left).padStart(2, '0')}`

  return (
    <div className="flex h-full flex-col bg-bg">
      <Header onBack={onBack} />
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col items-start gap-4 overflow-y-auto px-5 py-4">
        <div className="flex w-full flex-col items-start gap-[2px]">
          <p className="text-[14px] leading-[24px] text-ink-2">Pendientes por aprobar</p>
          <p className="text-[24px] font-bold leading-normal text-ink">Aprobar compra de divisas</p>
        </div>

        <div className="flex w-full items-center gap-3">
          <div className="flex items-center justify-center rounded-full bg-yellow p-[10px]">
            <p className="text-[16px] font-bold leading-[24px] text-ink">CR</p>
          </div>
          <div className="relative h-[39px] min-w-px flex-1">
            <p className="trim absolute top-[5px] -left-px h-[15px] w-[197px] text-[14px] leading-[23px] text-ink">
              Solicitado por Carolina Restrepo
            </p>
            <p className="absolute top-[19px] left-0 whitespace-nowrap text-[12px] leading-normal text-ink-2">
              Analista de tesorería · hace 2 min
            </p>
          </div>
        </div>

        <div className="flex w-full animate-rise flex-col items-start gap-1 rounded-[16px] bg-ink px-[18px] py-4">
          <p className="whitespace-nowrap text-[28px] font-bold leading-normal text-white">USD 40.000</p>
          <p className="trim whitespace-nowrap text-[14px] leading-[23px] text-line-2">
            Pago a proveedor EE. UU. · vence el 20 de enero
          </p>
          <div className="h-px w-full bg-[#ffffff33]" />
          <div className="flex h-[26px] w-full items-center justify-between py-[6px] whitespace-nowrap">
            <p className="trim text-[14px] leading-[23px] text-line-2">Tasa</p>
            <p className="text-[17px] leading-[28px] text-white">$ 3.645</p>
          </div>
          <div className="flex h-[28px] w-full items-center justify-between py-[6px] whitespace-nowrap">
            <p className="trim text-[14px] leading-[23px] text-line-2">Total en pesos</p>
            <p className="text-[17px] leading-[28px] text-white">$ 145.800.000</p>
          </div>
        </div>

        <div className="flex w-full animate-rise items-center gap-[10px] rounded-[16px] border border-yellow bg-yellow-soft px-[14px] py-3 [animation-delay:60ms]">
          <Icon src={img.icClock} size={24} />
          <div className="flex min-w-px flex-1 flex-col items-start gap-px">
            <div className="flex items-center gap-[6px] whitespace-nowrap text-ink">
              <p className="trim text-[14px] leading-[23px]">Tasa reservada por</p>
              <p className={`text-[16px] font-bold leading-normal tabular-nums ${left <= 10 ? 'text-red' : ''}`}>{timer}</p>
            </div>
            <p className="text-[12px] leading-normal text-ink-2">
              Subió $ 5 desde la solicitud. Sigue dentro de la tasa máxima de $ 3.680.
            </p>
          </div>
        </div>

        <div className="flex w-full animate-rise flex-col items-start gap-2 rounded-[16px] border border-[#9c6eff] bg-lilac px-4 py-[14px] [animation-delay:120ms]">
          <div className="flex w-full items-center gap-2">
            <Icon src={img.icSparkle2} size={20} />
            <p className="trim whitespace-nowrap text-[14px] font-bold leading-[23px] text-ink">Por qué esta decisión</p>
          </div>
          {[
            'El dólar subió 2% esta semana y sigue volátil.',
            'Comprar hoy evita pagar más si el dólar sigue subiendo antes del 20 de enero.',
            'Frente al presupuesto: $ 1.800.000 más.',
          ].map((t) => (
            <div key={t} className="flex w-full items-start gap-2 leading-normal text-ink">
              <p className="font-open text-[14px] font-bold">•</p>
              <p className="min-w-px flex-1 text-[12px]">{t}</p>
            </div>
          ))}
          <div className="flex items-center gap-1 pt-[2px]">
            <p className="trim whitespace-nowrap text-[14px] leading-[23px] text-ink">Ver ficha completa</p>
            <Icon src={img.icChevronXs} size={16} />
          </div>
        </div>
      </div>
      <BottomBar>
        <PrimaryButton onClick={aprobar} disabled={aprobando}>
          {aprobando ? (
            <span className="flex items-center gap-2">
              <span className="size-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />
              Aprobando…
            </span>
          ) : (
            'Aprobar'
          )}
        </PrimaryButton>
        <SecondaryButton onClick={onRechazar}>Rechazar</SecondaryButton>
      </BottomBar>
    </div>
  )
}
