import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType } from "framer"

/**
 * Realistic Die-line fold hero for Framer.
 * Includes 6 hexagonal tray walls, 60-degree tapered glue flaps,
 * and a true 3D telescoping hexagonal lid with 6 downward skirt walls.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function FoldHero(props) {
    const { baseColor, wallColor, flapColor, lidColor, accent, bg, textColor, scrollLength, size, line1, line2, line3 } = props
    const outer = useRef<HTMLDivElement>(null)
    const box = useRef<HTMLDivElement>(null)
    const lid = useRef<HTMLDivElement>(null)
    const sides = useRef<HTMLDivElement[]>([])
    const flaps = useRef<HTMLDivElement[]>([])
    const caps = useRef<HTMLParagraphElement[]>([])

    const wallH = size * 0.72
    const flapW = size * 0.22
    const lidSize = size * 1.055
    const lidSkirtH = size * 0.3

    useEffect(() => {
        const cl = (x: number) => Math.min(1, Math.max(0, x))
        const ez = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
        const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const render = (p: number) => {
            const wallQ = ez(cl(p / 0.62))
            const flapQ = ez(cl((p - 0.06) / 0.44))
            sides.current.forEach((s, i) => {
                if (s) s.style.transform = `rotateZ(${30 + i * 60}deg) translateX(${size * 0.866025}px) rotateY(${-90 * wallQ}deg)`
            })
            flaps.current.forEach((f) => {
                if (f) f.style.transform = `rotateX(${60 * flapQ}deg)`
            })
            if (box.current) box.current.style.transform = `rotateX(${56 * ez(cl(p / 0.55 + 0.15))}deg) rotateZ(${28 * p}deg)`
            const lidAppear = cl((p - 0.58) / 0.14)
            const lidDrop = ez(cl((p - 0.64) / 0.36))
            if (lid.current) {
                lid.current.style.opacity = String(lidAppear)
                lid.current.style.transform = `translateZ(${wallH + 2 + (1 - lidDrop) * size * 1.25}px)`
            }
            const on = p < 0.3 ? 0 : p < 0.68 ? 1 : 2
            caps.current.forEach((c, i) => c && (c.style.opacity = i === on || rm ? "1" : "0"))
        }
        if (rm) return render(1)
        let ticking = false
        const tick = () => {
            ticking = false
            const el = outer.current
            if (!el) return
            const r = el.getBoundingClientRect()
            render(cl(-r.top / (r.height - window.innerHeight)))
        }
        const req = () => {
            if (!ticking) {
                ticking = true
                requestAnimationFrame(tick)
            }
        }
        window.addEventListener("scroll", req, { passive: true })
        window.addEventListener("resize", req)
        tick()
        return () => {
            window.removeEventListener("scroll", req)
            window.removeEventListener("resize", req)
        }
    }, [size, wallH])

    const hexClip = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)"
    const flapClip = "polygon(0 0, 100% 0, 74% 100%, 22% 100%)"
    const hex = {
        position: "absolute" as const,
        left: "50%",
        top: "50%",
        width: size * 2,
        height: size * 1.73205,
        margin: `${-size * 0.866025}px 0 0 ${-size}px`,
        clipPath: hexClip,
    }
    const lidHex = {
        position: "absolute" as const,
        left: "50%",
        top: "50%",
        width: lidSize * 2,
        height: lidSize * 1.73205,
        margin: `${-lidSize * 0.866025}px 0 0 ${-lidSize}px`,
        clipPath: hexClip,
    }

    return (
        <div ref={outer} style={{ height: `${scrollLength * 100}vh`, width: "100%", background: bg, position: "relative" }}>
            <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", display: "grid", gridTemplateRows: "1fr auto" }}>
                <div style={{ perspective: 1400, position: "relative", minHeight: 0 }} aria-hidden="true">
                    <div ref={box} style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
                        <div style={{ ...hex, background: baseColor }} />
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <div
                                key={i}
                                ref={(el) => el && (sides.current[i] = el)}
                                style={{
                                    position: "absolute",
                                    left: "50%",
                                    top: "50%",
                                    width: wallH,
                                    height: size,
                                    marginTop: -size / 2,
                                    transformOrigin: "0 50%",
                                    transformStyle: "preserve-3d",
                                    background: wallColor,
                                    borderRight: `2px solid ${accent}`,
                                    borderLeft: `2px dashed ${accent}`,
                                }}
                            >
                                <div
                                    ref={(el) => el && (flaps.current[i] = el)}
                                    style={{
                                        position: "absolute",
                                        left: 0,
                                        top: "100%",
                                        width: wallH,
                                        height: flapW,
                                        transformOrigin: "50% 0%",
                                        clipPath: flapClip,
                                        background: flapColor,
                                        borderTop: `1.5px dashed ${accent}`,
                                    }}
                                />
                            </div>
                        ))}
                        <div ref={lid} style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", opacity: 0 }}>
                            <div style={{ ...lidHex, background: lidColor, boxShadow: `inset 0 0 0 3px ${accent}` }} />
                            {[0, 1, 2, 3, 4, 5].map((i) => (
                                <div
                                    key={i}
                                    style={{
                                        position: "absolute",
                                        left: "50%",
                                        top: "50%",
                                        width: lidSkirtH,
                                        height: lidSize,
                                        marginTop: -lidSize / 2,
                                        transformOrigin: "0 50%",
                                        background: lidColor,
                                        borderLeft: `2px solid ${accent}`,
                                        transform: `rotateZ(${30 + i * 60}deg) translateX(${lidSize * 0.866025}px) rotateY(90deg)`,
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
                <div style={{ position: "relative", minHeight: 120, padding: "0 24px 32px", color: textColor }}>
                    {[line1, line2, line3].map((t, i) => (
                        <p
                            key={i}
                            ref={(el) => el && (caps.current[i] = el)}
                            style={{ position: "absolute", margin: 0, fontSize: "clamp(24px,4vw,42px)", lineHeight: 1.1, fontWeight: 700, opacity: i === 0 ? 1 : 0 }}
                        >
                            {t}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    )
}

FoldHero.defaultProps = {
    baseColor: "#e6e6d6",
    wallColor: "#3d5c36",
    flapColor: "#c9c8b4",
    lidColor: "#262624",
    accent: "#e8a33d",
    bg: "#4b7042",
    textColor: "#e6e6d6",
    scrollLength: 2.2,
    size: 104,
    line1: "Every box I design starts as a flat drawing with glue flaps.",
    line2: "Glue tabs tuck at 60° as it folds into form.",
    line3: "Then a 3D telescoping lid seals it.",
}

addPropertyControls(FoldHero, {
    bg: { type: ControlType.Color, title: "Background" },
    baseColor: { type: ControlType.Color, title: "Base" },
    wallColor: { type: ControlType.Color, title: "Walls" },
    flapColor: { type: ControlType.Color, title: "Glue Flaps" },
    lidColor: { type: ControlType.Color, title: "Lid" },
    accent: { type: ControlType.Color, title: "Fold lines" },
    textColor: { type: ControlType.Color, title: "Text" },
    scrollLength: { type: ControlType.Number, title: "Scroll length", min: 1.5, max: 6, step: 0.1 },
    size: { type: ControlType.Number, title: "Box size", min: 60, max: 180, step: 5 },
    line1: { type: ControlType.String, title: "Caption 1" },
    line2: { type: ControlType.String, title: "Caption 2" },
    line3: { type: ControlType.String, title: "Caption 3" },
})
