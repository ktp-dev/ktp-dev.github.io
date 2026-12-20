'use client'

import Image from 'next/image'
import { useState } from 'react'
import { headshotFraming } from './headshotFraming'

type MemberPhotoProps = {
  src: string
  alt: string
  className?: string
  sizes: string
  priority?: boolean
}

export default function MemberPhoto({
  src,
  alt,
  className,
  sizes,
  priority = false,
}: MemberPhotoProps) {
  const [imgSrc, setImgSrc] = useState(src)

  const frame = headshotFraming[imgSrc.slice(imgSrc.lastIndexOf('/') + 1)]
  const [zoom, x, y] = frame ?? [1, 50, 50]
  const position = `${x}% ${y}%`

  const photo = (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes={sizes}
      className={frame ? 'object-cover' : className}
      style={frame ? { objectPosition: position, transformOrigin: position, scale: zoom } : undefined}
      priority={priority}
      onError={() => setImgSrc('/images/default.jpg')}
    />
  )

  if (!frame) return photo

  return (
    <span className={`absolute inset-0 overflow-hidden ${className ?? ''}`}>
      {photo}
    </span>
  )
}
