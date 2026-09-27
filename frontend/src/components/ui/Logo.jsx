const SIZES = {
  // Header: compacto, altura fija 80px manteniendo proporción.
  compact: 'h-20 w-auto',
  // Footer y otros: ancho completo hasta 220px, alto proporcional.
  full: 'h-auto w-full max-w-[220px]',
}

export default function Logo({ variant = 'full', className = '' }) {
  return (
    <img
      src="/logo.png"
      alt="ASESORIA - Contable, Tributaria, Laboral e Integrados"
      className={`${SIZES[variant] ?? SIZES.full} ${className}`}
    />
  )
}
