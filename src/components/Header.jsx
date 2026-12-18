import { img } from '../assets'
import { Icon, LogoMark } from './ui'

// "Header" component shared by every inner screen: Volver · logo · Ayuda.
export default function Header({ backLabel = 'Volver', onBack }) {
  return (
    <div className="flex h-[67px] w-full shrink-0 items-center justify-between bg-bg px-5 pt-5 pb-1">
      <button onClick={onBack} className="flex items-center gap-1">
        <Icon src={img.icBack} size={24} />
        <span className="text-[17px] leading-[28px] text-ink">{backLabel}</span>
      </button>
      <LogoMark />
      <div className="flex items-center gap-[6px]">
        <span className="text-[17px] leading-[28px] text-ink">Ayuda</span>
        <Icon src={img.icHelp} size={26} />
      </div>
    </div>
  )
}
