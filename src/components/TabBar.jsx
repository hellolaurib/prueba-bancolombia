import { img } from '../assets'
import { Icon } from './ui'

const TABS = [
  { id: 'inicio', label: 'Inicio', icon: img.tabInicio },
  { id: 'transacciones', label: 'Transacciones', icon: img.tabTransacciones },
  { id: 'divisas', label: 'Divisas', icon: img.tabDivisas, bold: true },
  { id: 'tramites', label: 'Trámites', icon: img.tabTramites },
  { id: 'ajustes', label: 'Ajustes', icon: img.tabAjustes },
]

// "Menu inferior": the active tab sits on a yellow block.
export default function TabBar({ active, onInicio }) {
  return (
    <div className="flex h-[63px] w-full shrink-0 items-start overflow-clip bg-white pb-6">
      {TABS.map((t) => (
        <button
          key={t.id}
          onClick={t.id === 'inicio' ? onInicio : undefined}
          className={`flex min-w-px flex-1 flex-col items-center gap-1 overflow-clip py-[10px] ${
            active === t.id ? 'bg-yellow' : 'bg-white'
          }`}
        >
          <Icon src={t.icon} size={24} />
          <span className={`whitespace-nowrap text-[11px] leading-normal text-ink ${t.bold ? 'font-bold' : ''}`}>
            {t.label}
          </span>
        </button>
      ))}
    </div>
  )
}
