import { img } from '../assets'

// "Notificacion push" (350×71), slides down from the top of the device.
export default function Push({ title, body, onClick }) {
  return (
    <button
      onClick={onClick}
      className="absolute top-3 left-1/2 z-30 w-[350px] -translate-x-1/2"
      aria-label={`Notificación: ${title}`}
    >
      <div className="flex animate-push items-center gap-[10px] overflow-clip rounded-[18px] bg-[#2c2a29fa] px-[14px] py-3 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
        <div className="flex shrink-0 items-start overflow-clip rounded-[8px] bg-yellow px-[5px] py-[6px]">
          <div className="flex w-[28px] flex-col items-start overflow-clip">
            <div className="relative h-[25.163px] w-[197.811px] shrink-0">
              <img alt="" src={img.logoPush} className="absolute inset-0 block size-full max-w-none" />
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start gap-px leading-normal">
          <p className="whitespace-nowrap text-[11px] text-line-2">Bancolombia Negocios · ahora</p>
          <p className="whitespace-nowrap text-[13px] font-bold text-white">{title}</p>
          <p className="w-[270px] text-[12px] text-line-2">{body}</p>
        </div>
      </div>
    </button>
  )
}
