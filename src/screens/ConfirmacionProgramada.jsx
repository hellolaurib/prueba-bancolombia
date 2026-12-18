import { img } from '../assets'
import { BottomBar, Icon, PrimaryButton, SecondaryButton } from '../components/ui'
import Header from '../components/Header'
import { USD, VIGENCIA, pesos } from '../data/compra'

// Result of an approved target-rate purchase (not in Figma). Same layout
// as "Confirmación"; the status is "Programado", as in Pagos pendientes.
export default function ConfirmacionProgramada({ tasa, onInicio, onPendientes }) {
  return (
    <div className="flex h-full flex-col bg-bg">
      <Header backLabel="Inicio" onBack={onInicio} />
      <div className="flex min-h-0 flex-1 flex-col items-start gap-4 overflow-y-auto px-5 py-4">
        <div className="flex w-full flex-col items-center gap-[10px] pt-2 pb-1">
          <div className="flex animate-pop rounded-full bg-[#1ceb72] p-4">
            <Icon src={img.icCheck} size={36} />
          </div>
          <p className="w-full animate-rise text-center text-[24px] font-bold leading-normal text-ink [animation-delay:200ms]">
            Tu compra quedó programada
          </p>
          <p className="trim w-full animate-rise text-center text-[14px] leading-[23px] text-ink-2 [animation-delay:280ms]">
            Aprobada por Andrés Gómez · 16 dic, 8:14 p. m.
          </p>
        </div>
        <div className="flex w-full animate-rise flex-col items-start rounded-[16px] bg-white px-4 py-[6px] shadow-card [animation-delay:360ms]">
          <div className="flex w-full items-center gap-[10px] py-3">
            <div className="flex min-w-px flex-1 flex-col items-start gap-px whitespace-nowrap">
              <p className="text-[16px] leading-[26px] text-ink">USD 40.000 a {pesos(tasa)}</p>
              <p className="trim text-[14px] leading-[23px] text-ink-2">Total estimado {pesos(tasa * USD)}</p>
            </div>
            <div className="rounded-full bg-green-soft px-[10px] py-1">
              <p className="whitespace-nowrap font-open text-[12px] font-semibold leading-normal text-green">Programado</p>
            </div>
          </div>
        </div>
        <p className="w-full animate-rise text-center text-[12px] leading-[18px] text-ink-2 [animation-delay:420ms]">
          Vigente hasta el {VIGENCIA}. Te avisaremos cuando se compre o si el dólar no llega a tu tasa a tiempo.
        </p>
      </div>
      <BottomBar>
        <SecondaryButton onClick={onInicio}>Volver al inicio</SecondaryButton>
        <PrimaryButton onClick={onPendientes}>Ver pagos pendientes</PrimaryButton>
      </BottomBar>
    </div>
  )
}
