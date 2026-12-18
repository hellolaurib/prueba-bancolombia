import { img } from '../assets'
import { BottomBar, Icon, PrimaryButton, SecondaryButton, Title } from '../components/ui'
import Header from '../components/Header'
import { TASA_HOY, TASA_PRESUPUESTO, USD, VIGENCIA, pesos } from '../data/compra'

const SUGERIDAS = [3580, TASA_PRESUPUESTO, 3620]

function Fila({ label, children, valueClass }) {
  return (
    <div className="flex w-full items-center justify-between py-[6px] whitespace-nowrap">
      <p className="trim text-[14px] leading-[23px] text-ink-2">{label}</p>
      <p className={valueClass}>{children}</p>
    </div>
  )
}

// "Programar por tasa objetivo" (not in Figma): same visual language as
// Cotización. The purchase only runs if the dollar reaches the target rate.
export default function ProgramarCompra({ tasa, setTasa, onBack, onEnviar, onCancelar, enviado }) {
  const valida = tasa >= 3000 && tasa < TASA_HOY
  const ahorro = (TASA_HOY - tasa) * USD

  return (
    <div className="flex h-full flex-col bg-bg">
      <Header onBack={onBack} />
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col items-start gap-3 overflow-y-auto px-5 py-4">
        <Title eyebrow="Divisas · Comprar">Programa tu compra</Title>

        <div className="flex w-full animate-rise items-center gap-[10px] rounded-[16px] border border-yellow bg-yellow-soft px-[14px] py-3">
          <Icon src={img.icInfo} size={24} />
          <div className="flex min-w-px flex-1 flex-col items-start">
            <div className="flex items-center gap-[6px] whitespace-nowrap text-[16px] leading-[26px] text-ink">
              <p>Dólar hoy</p>
              <p className="font-bold">{pesos(TASA_HOY)}</p>
            </div>
            <p className="text-[12px] leading-normal text-ink-2">
              Compramos automáticamente cuando el dólar llegue a tu tasa objetivo.
            </p>
          </div>
        </div>

        <div className="flex w-full animate-rise flex-col items-start gap-2 rounded-[16px] bg-white px-4 py-[14px] shadow-card [animation-delay:60ms]">
          <p className="trim whitespace-nowrap text-[14px] leading-[23px] text-ink">Tasa objetivo</p>
          <label
            className={`flex w-full items-center justify-between rounded-[12px] border bg-bg px-[14px] py-3 ${
              valida ? 'border-line-2 focus-within:border-ink' : 'border-red'
            }`}
          >
            <span className="flex items-center text-[17px] leading-[28px] text-ink">
              $&nbsp;
              <input
                inputMode="numeric"
                aria-label="Tasa objetivo en pesos"
                value={tasa ? tasa.toLocaleString('es-CO') : ''}
                onChange={(e) => setTasa(Number(e.target.value.replace(/\D/g, '').slice(0, 4)))}
                className="w-[120px] bg-transparent outline-none"
              />
            </span>
            <Icon src={img.icEdit} size={20} />
          </label>
          <div className="flex w-full gap-2">
            {SUGERIDAS.map((t) => (
              <button
                key={t}
                onClick={() => setTasa(t)}
                className={`rounded-full border px-3 py-[6px] text-[12px] leading-normal transition ${
                  tasa === t ? 'border-ink bg-ink text-white' : 'border-line-2 bg-white text-ink'
                }`}
              >
                {pesos(t)}
                {t === TASA_PRESUPUESTO && ' · presupuesto'}
              </button>
            ))}
          </div>
          <p className={`text-[12px] leading-normal ${valida ? 'text-ink-2' : 'text-red'}`}>
            {valida
              ? `Vigente hasta el ${VIGENCIA}, un día antes de que venza el pago. Si no se alcanza, les avisamos a los dos para decidir a tiempo.`
              : `La tasa objetivo debe ser menor que el dólar de hoy (${pesos(TASA_HOY)}). Para comprar a la tasa actual, elige "Comprar ahora".`}
          </p>
        </div>

        <div className="flex w-full flex-col items-start rounded-[16px] bg-white px-4 py-[10px] shadow-card">
          <Fila label="Comprarás" valueClass="trim text-[15px] font-bold leading-[23px] text-ink">USD 40.000</Fila>
          <Fila label="Tasa objetivo" valueClass="text-[16px] leading-[24px] text-ink">{valida ? pesos(tasa) : '—'}</Fila>
          <div className="h-px w-full bg-line" />
          <Fila label="Total estimado" valueClass="text-[16px] font-bold leading-[24px] text-ink">
            {valida ? pesos(tasa * USD) : '—'}
          </Fila>
          <Fila label="Frente a comprar hoy" valueClass="text-[15px] leading-normal text-green">
            {valida ? `${pesos(ahorro)} menos` : '—'}
          </Fila>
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
        <PrimaryButton onClick={onEnviar} disabled={enviado || !valida}>
          {enviado ? 'Enviado a Andrés ✓' : 'Enviar a aprobación'}
        </PrimaryButton>
        <SecondaryButton onClick={onCancelar}>Cancelar</SecondaryButton>
      </BottomBar>
    </div>
  )
}
