import { useState } from 'react'
import { img } from '../assets'
import { BottomBar, Icon, PrimaryButton, SecondaryButton } from '../components/ui'
import Header from '../components/Header'

// 05 Confirmación (node 213:852)
export default function Confirmacion({ onInicio }) {
  const [descargado, setDescargado] = useState(false)

  return (
    <div className="relative flex h-full flex-col bg-bg">
      <Header backLabel="Inicio" onBack={onInicio} />
      <div className="flex min-h-0 flex-1 flex-col items-start gap-4 overflow-y-auto px-5 py-4">
        <div className="flex w-full flex-col items-center gap-[10px] pt-2 pb-1">
          <div className="flex animate-pop rounded-full bg-[#1ceb72] p-4">
            <Icon src={img.icCheck} size={36} />
          </div>
          <p className="w-full animate-rise text-center text-[24px] font-bold leading-normal text-ink [animation-delay:200ms]">
            Tu compra fue exitosa
          </p>
          <p className="trim w-full animate-rise text-center text-[14px] leading-[23px] text-ink-2 [animation-delay:280ms]">
            Aprobada por Andrés Gómez · 16 dic, 8:14 p. m.
          </p>
        </div>
        <div className="flex w-full animate-rise flex-col items-start rounded-[16px] bg-white px-4 py-[6px] shadow-card [animation-delay:360ms]">
          <div className="flex w-full items-center gap-[10px] py-3">
            <div className="flex min-w-px flex-1 flex-col items-start gap-px whitespace-nowrap">
              <p className="text-[16px] leading-[26px] text-ink">USD 40.000 comprados</p>
              <p className="trim text-[14px] leading-[23px] text-ink-2">A $ 3.645 · $ 145.800.000</p>
            </div>
            <div className="rounded-full bg-green-soft px-[10px] py-1">
              <p className="whitespace-nowrap font-open text-[12px] font-semibold leading-normal text-green">Realizado</p>
            </div>
          </div>
        </div>
        <p className="w-full animate-rise text-center font-open text-[12px] leading-normal text-ink-2 [animation-delay:420ms]">
          Comprobante N.° 0048213
        </p>
      </div>
      <BottomBar>
        <SecondaryButton onClick={onInicio}>Volver al comercio</SecondaryButton>
        <PrimaryButton onClick={() => setDescargado(true)}>Descargar comprobante</PrimaryButton>
      </BottomBar>
      {descargado && (
        <div
          key="toast"
          onAnimationEnd={(e) => e.animationName === 'rise' && setTimeout(() => setDescargado(false), 1600)}
          className="absolute bottom-[150px] left-1/2 -translate-x-1/2 animate-rise rounded-full bg-ink px-4 py-2 text-[13px] whitespace-nowrap text-white shadow-card"
        >
          Comprobante descargado
        </div>
      )}
    </div>
  )
}
