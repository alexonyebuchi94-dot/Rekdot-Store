// Official Rekdot lockup: original R/cart mark with the spaced uppercase wordmark.
export default function Logo({ size = 32, showWordmark = true }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap" aria-label="Rekdot">
      <img
        src="/rekdot-mark.png"
        alt=""
        aria-hidden="true"
        height={size}
        style={{ height: size, width: 'auto' }}
        className="object-contain"
      />
      <span className="font-semibold text-white tracking-[0.28em] text-sm sm:text-base leading-none">
        REKDOT
      </span>
    </span>
  )
}
