"use client"

import { useState } from "react"
import Image from "next/image"

interface CoverImageProps {
    src: string
    alt: string
    /** Displayed width in CSS pixels. Leave out to fill the parent (which must be positioned). */
    size?: number
    /** `sizes` hint, for covers whose width depends on the screen. */
    sizes?: string
    /** Load right away instead of when scrolled near. */
    eager?: boolean
    className?: string
}

/**
 * Song cover, resized to the size it is shown at.
 * Covers uploaded to /music/ go through next/image; covers on other hosts, and
 * any cover the optimizer can't serve, fall back to the original file.
 */
export function CoverImage({ src, alt, size, sizes, eager, className }: CoverImageProps) {
    const [failedSrc, setFailedSrc] = useState<string | null>(null)
    const box = size ? { width: size, height: size } : null
    const loading = eager ? "eager" : "lazy"

    if (!src.startsWith("/music/") || failedSrc === src) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={src}
                alt={alt}
                {...box}
                loading={loading}
                className={box ? className : `absolute inset-0 h-full w-full ${className ?? ""}`}
            />
        )
    }

    return (
        <Image
            src={src}
            alt={alt}
            {...(box ?? { fill: true })}
            sizes={sizes}
            loading={loading}
            fetchPriority={eager ? "high" : undefined}
            className={className}
            onError={() => setFailedSrc(src)}
        />
    )
}
