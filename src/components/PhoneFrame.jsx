// One device, centered, like Figma's Present view. The frames in the
// file are 390×844 (iPhone 14/15 size).
export default function PhoneFrame({ children, overlay }) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-4 px-4 py-8">
      <div className="relative h-[844px] max-h-[92vh] w-[390px] overflow-hidden rounded-[44px] bg-bg shadow-[0_30px_70px_-15px_rgba(44,42,41,0.45)] ring-8 ring-ink">
        {children}
        {overlay}
      </div>
      <p className="max-w-[390px] text-center font-open text-[12px] text-ink-2">
        Prototipo de una prueba de diseño UX/UI. No es una aplicación oficial del banco.
      </p>
    </div>
  )
}
