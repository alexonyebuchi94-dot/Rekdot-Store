// Official Rekdot lockup image already contains both the R/cart symbol and REKDOT wordmark.
export default function Logo({ size = 32 }) {
  return (
    <span className="inline-flex items-center whitespace-nowrap" aria-label="Rekdot">
      <img
        src="/rekdot-mark.png"
        alt="Rekdot"
        height={size}
        style={{ height: size, width: 'auto' }}
        className="object-contain"
      />
    </span>
  )
}
