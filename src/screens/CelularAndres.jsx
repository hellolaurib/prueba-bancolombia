// Transition between Carolina's phone and Andrés's phone (not in Figma):
// a lock screen on a different background so the change of person is
// obvious. The approval push lands on top of it (rendered by App).
export default function CelularAndres({ pushVisible }) {
  return (
    <div className="flex h-full flex-col items-center bg-[radial-gradient(120%_80%_at_50%_0%,#5b74c9_0%,#2f3f86_50%,#172049_100%)] px-8 text-white">
      <div className="mt-[112px] flex flex-col items-center gap-1">
        <p className="text-[15px] text-white/80">lunes 16 de diciembre</p>
        <p className="text-[72px] font-bold leading-none tracking-tight">8:13</p>
      </div>

      <div className="mt-auto mb-[120px] flex animate-rise flex-col items-center gap-4 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-yellow">
          <span className="text-[22px] font-bold text-ink">AG</span>
        </div>
        <p className="text-[22px] font-bold leading-snug">
          Mientras tanto, en el celular de Andrés…
        </p>
        <p className="text-[14px] leading-[20px] text-white/80">
          Andrés Gómez · Gerente financiero
          <br />
          Importadora Andina S.A.S.
        </p>
        <p
          className={`mt-2 rounded-full bg-white/10 px-4 py-2 text-[13px] text-white transition-opacity duration-500 ${
            pushVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Toca la notificación de arriba para revisar la compra
        </p>
      </div>
    </div>
  )
}
