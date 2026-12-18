import { img } from '../assets'
import { BottomBar, Icon, PrimaryButton, SecondaryButton, Title } from '../components/ui'
import Header from '../components/Header'

function Fila({ label, children, valueClass }) {
  return (
    <div className="flex w-full items-center justify-between py-[6px] whitespace-nowrap">
      <p className="trim text-[14px] leading-[23px] text-ink-2">{label}</p>
      <p className={valueClass}>{children}</p>
    </div>
  )
}

// 03 Cotización (node 213:713). `enviado` is true once the request has
// been sent to Andrés: the primary button then shows it as sent.
export default function Cotizacion({ onBack, onEnviar, onRechazar, enviado }) {
  return (
    <div className="flex h-full flex-col bg-bg">
      <Header onBack={onBack} />
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col items-start gap-3 overflow-y-auto px-5 py-4">
        <Title eyebrow="Divisas · Comprar">Revisa tu compra</Title>

        <div className="flex w-full animate-rise items-center gap-[10px] rounded-[16px] border border-yellow bg-yellow-soft px-[14px] py-3">
          <Icon src={img.icInfo} size={24} />
          <div className="flex min-w-px flex-1 flex-col items-start">
            <div className="flex items-center gap-[6px] whitespace-nowrap text-[16px] leading-[26px] text-ink">
              <p>Tasa de referencia</p>
              <p className="font-bold">$ 3.640</p>
            </div>
            <p className="text-[12px] leading-normal text-ink-2">La tasa final se confirma cuando Andrés apruebe la compra.</p>
          </div>
        </div>

        <div className="flex w-full animate-rise flex-col items-start rounded-[16px] bg-white px-4 py-[10px] shadow-card [animation-delay:60ms]">
          <Fila label="Compras hoy" valueClass="trim text-[15px] font-bold leading-[23px] text-ink">USD 40.000</Fila>
          <Fila label="Tasa de tu presupuesto" valueClass="text-[16px] leading-[24px] text-ink">$ 3.600</Fila>
          <div className="h-px w-full bg-line" />
          <Fila label="Total en pesos" valueClass="text-[16px] font-bold leading-[24px] text-ink">$ 145.600.000</Fila>
          <Fila label="Frente a lo planeado" valueClass="text-[15px] leading-normal text-red">$ 1.600.000 más</Fila>
        </div>

        <div className="flex w-full animate-rise flex-col items-start gap-2 rounded-[16px] bg-white px-4 py-[14px] shadow-card [animation-delay:120ms]">
          <p className="trim whitespace-nowrap text-[14px] leading-[23px] text-ink">Tasa máxima que aceptas (opcional)</p>
          <div className="flex w-full items-center justify-between rounded-[12px] border border-line-2 bg-bg px-[14px] py-3">
            <p className="whitespace-nowrap text-[17px] leading-[28px] text-ink">$ 3.680</p>
            <Icon src={img.icEdit} size={20} />
          </div>
          <p className="text-[12px] leading-normal text-ink-2">
            Si al aprobar el dólar supera esta tasa, no compramos y les avisamos a los dos.
          </p>
        </div>

        <div className="flex w-full items-center gap-3 rounded-[16px] bg-white px-4 py-[14px] shadow-card">
          <Icon src={img.icCard} size={22} />
          <div className="flex min-w-px flex-1 flex-col items-start">
            <p className="trim h-[13px] w-[147px] text-[14px] leading-[23px] text-ink">Desde Cuenta Corriente</p>
            <p className="whitespace-nowrap text-[12px] leading-normal text-ink-2">123 - 456789 - 00</p>
          </div>
          <Icon src={img.icChevronSm} size={18} />
        </div>

        <div className="flex w-full items-start gap-[10px] rounded-[12px] bg-[#e9e9e9] px-[14px] py-3">
          <Icon src={img.icInfo2} size={20} />
          <p className="trim min-w-px flex-1 text-[12px] leading-[23px] text-ink">
            Esta compra supera tu límite de $ 50.000.000. Andrés Gómez, gerente financiero, debe aprobarla.
          </p>
        </div>
      </div>
      <BottomBar>
        <PrimaryButton onClick={onEnviar} disabled={enviado}>
          {enviado ? 'Enviado a Andrés ✓' : 'Enviar a aprobación'}
        </PrimaryButton>
        <SecondaryButton onClick={onRechazar}>Cancelar</SecondaryButton>
      </BottomBar>
    </div>
  )
}
