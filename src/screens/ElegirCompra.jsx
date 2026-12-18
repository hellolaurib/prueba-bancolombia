import { useEffect, useState } from 'react'
import { img } from '../assets'
import { BottomBar, Deco, Icon, PrimaryButton, Title } from '../components/ui'
import Header from '../components/Header'
import TabBar from '../components/TabBar'

// 02 Elegir cómo comprar (node 213:645)
export default function ElegirCompra({ onBack, onContinuar, onInicio }) {
  const [aviso, setAviso] = useState(0)

  useEffect(() => {
    if (!aviso) return
    const t = setTimeout(() => setAviso(0), 2500)
    return () => clearTimeout(t)
  }, [aviso])

  return (
    <div className="relative flex h-full flex-col bg-bg">
      <Header onBack={onBack} />
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col items-start gap-4 overflow-y-auto px-5 py-4">
        <Title eyebrow="Divisas · Comprar">¿Cómo quieres cubrir este pago?</Title>

        <div className="flex w-full animate-rise flex-col items-start gap-1 rounded-[16px] bg-ink px-[18px] py-4">
          <p className="whitespace-nowrap text-[16px] leading-[26px] text-white">Pago a proveedor EE. UU.</p>
          <p className="trim whitespace-nowrap text-[14px] leading-[23px] text-line-2">USD 40.000 · vence el 20 de enero</p>
          <div className="flex w-full items-center justify-between pt-[10px]">
            <div className="flex flex-col items-start whitespace-nowrap leading-normal">
              <p className="text-[24px] font-bold text-white">$ 145.600.000</p>
            </div>
            <div className="rounded-full bg-yellow px-[10px] py-1">
              <p className="whitespace-nowrap text-[12px] leading-normal text-ink">$1,6 M más de lo planeado</p>
            </div>
          </div>
        </div>

        <div
          className="flex w-full animate-rise flex-col items-start gap-[10px] rounded-[16px] bg-white p-[14px] shadow-card transition active:scale-[0.99] [animation-delay:60ms]"
        >
          <div className="flex w-full items-center gap-3">
            <div className="flex rounded-full bg-yellow p-[9px]">
              <Icon src={img.icBolt} size={20} />
            </div>
            <div className="flex min-w-px flex-1 flex-col items-start gap-[2px]">
              <div className="flex items-center gap-2">
                <p className="trim whitespace-nowrap text-[14px] font-bold leading-[23px] text-ink">Comprar ahora</p>
                <div className="rounded-full bg-green-soft px-2 py-[2px]">
                  <p className="whitespace-nowrap text-[12px] leading-normal text-ink">Recomendado</p>
                </div>
              </div>
              <p className="text-[12px] leading-[16px] text-ink-2">USD 40.000 a la tasa de este momento.</p>
            </div>
            <Icon src={img.radioOn} size={22} />
          </div>
          <div className="flex w-full items-start gap-2 rounded-[12px] bg-lilac px-3 py-[10px]">
            <Icon src={img.icSparkle} size={18} />
            <p className="trim min-w-px flex-1 text-[12px] leading-[17px] text-ink">
              ¿Por qué te lo recomendamos? El dólar subió esta semana y tu pago vence en 5 días. Comprar hoy evita que te cueste más si sigue subiendo.
            </p>
          </div>
        </div>

        {/* Not built in this prototype: shown as "Próximamente" so it
            doesn't lead to the buy-now review screen. */}
        <button
          onClick={() => setAviso((n) => n + 1)}
          aria-disabled="true"
          className="flex w-full animate-rise items-center gap-3 rounded-[16px] bg-white p-[14px] shadow-card [animation-delay:120ms]"
        >
          <div className="flex rounded-full bg-line p-[9px] opacity-60">
            <Icon src={img.icTarget2} size={20} />
          </div>
          <div className="flex min-w-px flex-1 flex-col items-start gap-[2px]">
            <div className="flex items-center gap-2">
              <p className="whitespace-nowrap text-[16px] leading-[26px] text-ink-2">Programar por tasa objetivo</p>
              <div className="rounded-full bg-line px-2 py-[2px]">
                <p className="whitespace-nowrap text-[11px] leading-normal text-ink-2">Próximamente</p>
              </div>
            </div>
            <p className="trim text-[14px] leading-[19px] text-ink-2">Se compra solo cuando el dólar llegue a la tasa que elijas.</p>
          </div>
          <span className="opacity-40">
            <Icon src={img.radioOff} size={22} />
          </span>
        </button>

        <div className="flex w-full items-center gap-2">
          <Icon src={img.icDoc} size={18} />
          <p className="trim min-w-px flex-1 text-[14px] leading-[23px] text-ink">¿Por qué subió el dólar? Léelo en 1 minuto</p>
          <Icon src={img.icChevronSm} size={18} />
        </div>
      </div>

      <Deco src={img.deco7} left={293.37} top={596.86} boxW={111.196} boxH={115.123} w={77.852} h={88.233} rotate={-29.48} inset="-8.5% -9.64% -8.5% -9.63%" />
      <Deco src={img.deco5} left={359} top={657} boxW={32.166} boxH={27.638} w={28} h={22} rotate={-12.75} inset="-15.91% -12.5%" />

      <div className="relative z-10">
        <BottomBar>
          <PrimaryButton onClick={onContinuar}>Continuar</PrimaryButton>
        </BottomBar>
        <TabBar active="divisas" onInicio={onInicio} />
      </div>

      {aviso > 0 && (
        <div
          key={aviso}
          role="status"
          className="absolute bottom-[160px] left-1/2 z-20 w-[300px] -translate-x-1/2 animate-rise rounded-[14px] bg-ink px-4 py-3 text-center text-[13px] leading-[18px] text-white shadow-card"
        >
          Próximamente podrás programar compras por tasa objetivo.
        </div>
      )}
    </div>
  )
}
