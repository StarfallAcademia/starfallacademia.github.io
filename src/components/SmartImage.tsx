import { useState, type ReactNode } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  configKey: string;
  placeholderTitle: string;
  placeholderSub?: string;
  icon?: ReactNode;
  className?: string;
  imgClassName?: string;
  arched?: boolean;
  hatched?: boolean;
}

/**
 * Muestra la imagen real cuando existe una ruta válida en `src/config/images.ts`.
 * Si la ruta está vacía o falla al cargar, muestra un marco elegante estilo
 * Cozy Dark Academia indicando qué clave actualizar en `IMAGES`.
 */
export function SmartImage({
  src,
  alt,
  configKey,
  placeholderTitle,
  placeholderSub,
  icon,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  arched = false,
  hatched = false,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src && src.trim().length > 0 && !hasError);

  const shapeClass = arched ? 'rounded-t-full rounded-b-xl' : 'rounded-xl';

  if (showImage) {
    return (
      <div className={`relative overflow-hidden bg-[#16142a] ${shapeClass} ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden flex flex-col items-center justify-center text-center p-5 border border-[#e5b85c]/20 ${
        hatched ? 'starfall-placeholder-hatch' : 'bg-[#1f1c38]'
      } ${shapeClass} ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="pointer-events-none absolute inset-2 border border-[#e5b85c]/10 rounded-[inherit]" />
      {icon && (
        <div className="mb-3 text-[#e5b85c]/80" aria-hidden="true">
          {icon}
        </div>
      )}
      <p className="text-xs font-semibold tracking-wide text-[#eceaf6]/90 leading-snug max-w-[16rem]">
        {placeholderTitle}
      </p>
      {placeholderSub && (
        <p className="mt-1 text-[11px] text-[#a6a1c2] leading-snug max-w-[16rem]">
          {placeholderSub}
        </p>
      )}
      <span className="mt-2.5 text-[10px] font-mono tracking-tight text-[#9d7bf2]/90 break-all">
        {configKey}
      </span>
    </div>
  );
}
