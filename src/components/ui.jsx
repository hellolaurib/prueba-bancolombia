import { img } from '../assets'

// A fixed-size icon slot, as every "icon/icon" instance in the Figma file.
export function Icon({ src, size = 24, className = '' }) {
  return (
    <span className={`relative block shrink-0 ${className}`} style={{ width: size, height: size }}>
      <img alt="" src={src} className="absolute inset-0 block size-full max-w-none" />
    </span>
  )
}

// The logo SVG is the full wordmark; the design crops it down to the
// symbol by clipping, exactly as Figma does (inset 0 -606.48% -0.65% 0.01%).
export function LogoMark({ src = img.logoDark, w = 28, h = 25 }) {
  return (
    <span className="relative block shrink-0 overflow-clip" style={{ width: w, height: h }}>
      <span className="absolute" style={{ inset: '0 -606.48% -0.65% 0.01%' }}>
        <img alt="" src={src} className="absolute inset-0 block size-full max-w-none" />
      </span>
    </span>
  )
}

// A rotated decorative stroke ("Vector" nodes): outer box sized to the
// rotated bounds, inner element rotated, image bleeding by the given inset.
export function Deco({ src, left, top, boxW, boxH, w, h, rotate, inset }) {
  return (
    <div
      className="pointer-events-none absolute flex items-center justify-center"
      style={{ left, top, width: boxW, height: boxH }}
    >
      <div className="flex-none" style={{ transform: `rotate(${rotate}deg)` }}>
        <div className="relative" style={{ width: w, height: h }}>
          <div className="absolute" style={{ inset }}>
            <img alt="" src={src} className="block size-full max-w-none" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function PrimaryButton({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex w-full items-center justify-center rounded-full bg-yellow px-4 py-[14px] text-[16px] leading-[26px] text-ink transition active:scale-[0.98] disabled:opacity-70"
    >
      {children}
    </button>
  )
}

export function SecondaryButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center justify-center rounded-full border border-ink bg-white px-4 py-[13px] text-[16px] leading-[26px] text-ink transition active:scale-[0.98]"
    >
      {children}
    </button>
  )
}

// Sticky white bottom area holding the screen's action buttons.
export function BottomBar({ children }) {
  return (
    <div className="flex w-full shrink-0 flex-col items-center gap-[10px] bg-white px-5 pt-[14px] pb-[30px]">
      {children}
    </div>
  )
}

// Screen title block: grey eyebrow + bold H5.
export function Title({ eyebrow, children, gap = 10 }) {
  return (
    <div className="flex w-full flex-col items-start" style={{ gap }}>
      <p className="trim text-[14px] leading-[23px] text-ink-2">{eyebrow}</p>
      <p className="text-[24px] font-bold leading-normal text-ink">{children}</p>
    </div>
  )
}
