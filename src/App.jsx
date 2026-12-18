import { useEffect, useState } from 'react'
import PhoneFrame from './components/PhoneFrame'
import Push from './components/Push'
import MisDivisas from './screens/MisDivisas'
import PagosPendientes from './screens/PagosPendientes'
import ElegirCompra from './screens/ElegirCompra'
import Cotizacion from './screens/Cotizacion'
import CelularAndres from './screens/CelularAndres'
import Aprobacion from './screens/Aprobacion'
import Confirmacion from './screens/Confirmacion'

// Flow (Figma page "Bancolombia 3"):
// Divisas → Pagos pendientes → Comprar → Cotización → (Carolina sends)
// → Andrés's phone [push] → Aprobación → Confirmación
const PUSHES = {
  dolar: { title: 'El dólar subió 2%', body: 'Tu pago del 20 ene cuesta $ 1,6 M más. Toca para ver opciones' },
  aprobar: { title: 'Carolina pide aprobar una compra', body: 'USD 40.000 · Pago proveedor EE. UU.' },
}

const DOLAR_DELAY = 2500 // market alert after opening the app
const DOLAR_VISIBLE = 5000 // then it hides so it doesn't cover "Hola, Carolina"
const TO_ANDRES = 1500 // after "Enviado a Andrés ✓", switch to his phone
const ANDRES_PUSH = 1200 // his push arrives shortly after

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

  useEffect(() => {
    const t = setTimeout(() => setPush((p) => p ?? 'dolar'), DOLAR_DELAY)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (push !== 'dolar') return
    const t = setTimeout(() => setPush((p) => (p === 'dolar' ? null : p)), DOLAR_VISIBLE)
    return () => clearTimeout(t)
  }, [push])

  useEffect(() => {
    if (!(enviado && screen === 'cotizacion')) return
    const t = setTimeout(() => go('andres'), TO_ANDRES)
    return () => clearTimeout(t)
  }, [enviado, screen])

  useEffect(() => {
    if (screen !== 'andres') return
    const t = setTimeout(() => setPush('aprobar'), ANDRES_PUSH)
    return () => clearTimeout(t)
  }, [screen])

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
        onEnviar={() => setEnviado(true)}
        onRechazar={home}
        enviado={enviado}
      />
    ),
    andres: <CelularAndres pushVisible={push === 'aprobar'} />,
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
