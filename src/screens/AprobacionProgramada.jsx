import { useState } from 'react'
import { img } from '../assets'
import { BottomBar, Icon, PrimaryButton, SecondaryButton } from '../components/ui'
import Header from '../components/Header'
import { TASA_HOY, TASA_PRESUPUESTO, USD, VIGENCIA, pesos } from '../data/compra'

// Andrés's approval for a target-rate purchase (not in Figma). Same layout
// as "Aprobación (Andrés)", without the 0:30 reserved-rate timer since
// nothing is bought until the target rate is reached.
export default function AprobacionProgramada({ tasa, onBack, onAprobar, onRechazar }) {
  const [aprobando, setAprobando] = useState(false)
  const ahorro = (TASA_HOY - tasa) * USD
  const vsPresupuesto = (tasa - TASA_PRESUPUESTO) * USD

  const aprobar = () => {
    setAprobando(true)
    setTimeout(onAprobar, 900)
  }

  return (
    <div className="flex h-full flex-col bg-bg">
      <Header onBack={onBack} />
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col items-start gap-4 overflow-y-auto px-5 py-4">
        <div className="flex w-full flex-col items-start gap-[2px]">
          <p className="text-[14px] leading-[24px] text-ink-2">Pendientes por aprobar</p>
          <p className="text-[24px] font-bold leading-normal text-ink">Aprobar compra programada</p>
        </div>

        <div className="flex w-full items-center gap-3">
          <div className="flex items-center justify-center rounded-full bg-yellow p-[10px]">
            <p className="text-[16px] font-bold leading-[24px] text-ink">CR</p>
          </div>
          <div className="flex min-w-px flex-1 flex-col">
            <p className="text-[14px] leading-[20px] text-ink">Solicitado por Carolina Restrepo</p>
            <p className="text-[12px] leading-normal text-ink-2">Analista de tesorería · hace 2 min</p>
          </div>
        </div>

        <div className="flex w-full animate-rise flex-col items-start gap-1 rounded-[16px] bg-ink px-[18px] py-4">
          <p className="whitespace-nowrap text-[28px] font-bold leading-normal text-white">USD 40.000</p>
          <p className="trim whitespace-nowrap text-[14px] leading-[23px] text-line-2">
            Pago a proveedor EE. UU. · vence el 20 de enero
          </p>
          <div className="h-px w-full bg-[#ffffff33]" />
          {[
            ['Tasa objetivo', pesos(tasa)],
            ['Total estimado', pesos(tasa * USD)],
          ].map(([l, v]) => (
            <div key={l} className="flex h-[28px] w-full items-center justify-between py-[6px] whitespace-nowrap">
              <p className="trim text-[14px] leading-[23px] text-line-2">{l}</p>
              <p className="text-[17px] leading-[28px] text-white">{v}</p>
            </div>
          ))}
        </div>

        <div className="flex w-full animate-rise items-center gap-[10px] rounded-[16px] border border-yellow bg-yellow-soft px-[14px] py-3 [animation-delay:60ms]">
          <Icon src={img.icClock} size={24} />
          <div className="flex min-w-px flex-1 flex-col items-start gap-px">
            <div className="flex items-center gap-[6px] whitespace-nowrap text-ink">
              <p className="trim text-[14px] leading-[23px]">Vigente hasta el</p>
              <p className="text-[16px] font-bold leading-normal">{VIGENCIA}</p>
            </div>
            <p className="text-[12px] leading-normal text-ink-2">
              Dólar hoy: {pesos(TASA_HOY)}. Si no llega a {pesos(tasa)} antes, no compramos y les avisamos a los dos.
            </p>
          </div>
        </div>

        <div className="flex w-full animate-rise flex-col items-start gap-2 rounded-[16px] border border-[#9c6eff] bg-lilac px-4 py-[14px] [animation-delay:120ms]">
          <div className="flex w-full items-center gap-2">
            <Icon src={img.icSparkle2} size={20} />
            <p className="trim whitespace-nowrap text-[14px] font-bold leading-[23px] text-ink">Por qué esta decisión</p>
          </div>
          {[
            `Si el dólar baja a ${pesos(tasa)}, pagan ${pesos(ahorro)} menos que comprando hoy.`,
            vsPresupuesto > 0
              ? `Frente al presupuesto: ${pesos(vsPresupuesto)} más.`
              : vsPresupuesto < 0
                ? `Frente al presupuesto: ${pesos(-vsPresupuesto)} menos.`
                : 'Es la tasa del presupuesto: el pago queda cubierto según lo planeado.',
            'El riesgo: si el dólar sigue subiendo, el pago del 20 de enero queda sin cubrir.',
          ].map((t) => (
            <div key={t} className="flex w-full items-start gap-2 leading-normal text-ink">
              <p className="font-open text-[14px] font-bold">•</p>
              <p className="min-w-px flex-1 text-[12px]">{t}</p>
            </div>
          ))}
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
