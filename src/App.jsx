import { useEffect, useState } from 'react'
import PhoneFrame from './components/PhoneFrame'
import Push from './components/Push'
import MisDivisas from './screens/MisDivisas'
import PagosPendientes from './screens/PagosPendientes'
import ElegirCompra from './screens/ElegirCompra'
import Cotizacion from './screens/Cotizacion'
import Aprobacion from './screens/Aprobacion'
import Confirmacion from './screens/Confirmacion'

// Flow (Figma page "Bancolombia 3"):
// 01 Mis divisas → 01b Pagos pendientes → 02 Elegir cómo comprar →
// 03 Cotización → [push to Andrés] → 04 Aprobación → 05 Confirmación
const PUSHES = {
  dolar: { title: 'El dolár ha bajado 0.2%', body: 'Es la hora de comprar. Ingresa ahora' },
  aprobar: { title: 'Carolina pide aprobar una compra', body: 'USD 40.000 · Pago proveedor EE. UU.' },
}

export default function App() {
  const [stack, setStack] = useState(['divisas'])
  const [dir, setDir] = useState('fwd')
  const [push, setPush] = useState(null)
  const [enviado, setEnviado] = useState(false)
  const screen = stack[stack.length - 1]

  const go = (s) => {
    setDir('fwd')
    setPush(null)
    setStack((st) => [...st, s])
  }
  const back = () => {
    setDir('back')
    setPush(null)
    setStack((st) => (st.length > 1 ? st.slice(0, -1) : st))
  }
  const home = () => {
    setDir('back')
    setPush(null)
    setEnviado(false)
    setStack(['divisas'])
  }

  // The market alert arrives shortly after opening the app.
  useEffect(() => {
    const t = setTimeout(() => setPush((p) => p ?? 'dolar'), 2500)
    return () => clearTimeout(t)
  }, [])

  // Market alert dismisses itself; the approval request stays until tapped.
  useEffect(() => {
    if (push !== 'dolar') return
    const t = setTimeout(() => setPush(null), 6000)
    return () => clearTimeout(t)
  }, [push])

  const enviar = () => {
    setEnviado(true)
    setTimeout(() => setPush('aprobar'), 800)
  }

  const onPush = () => {
    if (push === 'dolar') go('elegir')
    if (push === 'aprobar') go('aprobacion')
  }

  const screens = {
    divisas: <MisDivisas onPendientes={() => go('pendientes')} onComprar={() => go('elegir')} />,
    pendientes: <PagosPendientes onBack={back} onPagar={() => go('elegir')} onInicio={home} />,
    elegir: <ElegirCompra onBack={back} onContinuar={() => go('cotizacion')} onInicio={home} />,
    cotizacion: (
      <Cotizacion
        onBack={() => {
          setEnviado(false)
          back()
        }}
        onEnviar={enviar}
        onRechazar={home}
        enviado={enviado}
      />
    ),
    aprobacion: <Aprobacion onBack={back} onAprobar={() => go('confirmacion')} onRechazar={home} />,
    confirmacion: <Confirmacion onInicio={home} />,
  }

  return (
    <PhoneFrame overlay={push && <Push key={push} {...PUSHES[push]} onClick={onPush} />}>
      <div key={screen} className={`absolute inset-0 ${dir === 'fwd' ? 'animate-in-right' : 'animate-in-left'}`}>
        {screens[screen]}
      </div>
    </PhoneFrame>
  )
}
