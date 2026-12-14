const festivePattern = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='44' viewBox='0 0 240 44'%3E%3Cg fill='none' stroke='%23b7a16b' stroke-opacity='.5' stroke-width='1.2'%3E%3Cpath d='M8 0v14m0 0L1 8m7 6 7-7m-7 7-5 8m5-8 7 8M218 0v13m0 0-7-7m7 7 7-7m-7 7-5 8m5-8 7 8'/%3E%3C/g%3E%3Cg stroke='%23d8b66a' stroke-opacity='.7' fill='%23a52b32' fill-opacity='.7'%3E%3Ccircle cx='38' cy='17' r='4'/%3E%3Ccircle cx='194' cy='25' r='3.5'/%3E%3C/g%3E%3Cg fill='%23e8d5a0' fill-opacity='.65'%3E%3Cpath d='m80 8 1.5 4.5L86 14l-4.5 1.5L80 20l-1.5-4.5L74 14l4.5-1.5zM154 25l1.2 3.3 3.3 1.2-3.3 1.2-1.2 3.3-1.2-3.3-3.3-1.2 3.3-1.2z'/%3E%3C/g%3E%3C/svg%3E\\")"

export default function ChristmasBanner() {
  return (
    <div
      className="relative flex min-h-10 items-center justify-center overflow-hidden border-b border-amber-200/20 bg-[#17251e] px-4 py-2 text-center text-xs font-semibold tracking-wide text-[#fff3d5] sm:text-sm"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(9,24,17,.48), rgba(9,24,17,.16), rgba(9,24,17,.48)), ${festivePattern}`,
        backgroundRepeat: 'no-repeat, repeat',
        backgroundSize: '100% 100%, 240px 44px',
      }}
    >
      <span className="relative z-10 drop-shadow-sm">Merry Christmas from Rekdot <span aria-hidden="true">🎄</span></span>
    </div>
  )
}
