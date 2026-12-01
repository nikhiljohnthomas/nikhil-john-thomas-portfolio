import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType } from "framer"

/**
 * Die-line fold hero for Framer.
 * Drop this on the page, set its height to "Fill" or Auto, and give the
 * "Scroll length" prop the number of screen heights the fold should take.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function FoldHero(props) {
    const { baseColor, wallColor, lidColor, accent, bg, textColor, scrollLength, size, line1, line2, line3 } = props
    const outer = useRef<HTMLDivElement>(null)
    const box = useRef<HTMLDivElement>(null)
    const lid = useRef<HTMLDivElement>(null)
    const sides = useRef<HTMLDivElement[]>([])
    const caps = useRef<HTMLParagraphElement[]>([])

    useEffect(() => {
        const cl = (x: number) => Math.min(1, Math.max(0, x))
        const ez = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
        const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const render = (p: number) => {
            const q = ez(cl(p / 0.6))
            sides.current.forEach((s, i) => {
                if (s) s.style.transform = `rotateZ(${30 + i * 60}deg) translateX(${size * 0.866}px) rotateY(${-90 * q}deg)`
            })
            if (box.current) box.current.style.transform = `rotateX(${58 * q}deg) rotateZ(${35 * p}deg)`
            const l = cl((p - 0.65) / 0.3)
            if (lid.current) {
                lid.current.style.opacity = String(l)
                lid.current.style.transform = `translateZ(${size * (2.6 - 1.8 * ez(l))}px)`
            }
            const on = p < 0.3 ? 0 : p < 0.7 ? 1 : 2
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
    }, [size])

    const hexClip = "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)"
    const hex = {
        position: "absolute" as const,
        left: "50%",
        top: "50%",
        width: size * 2,
        height: size * 1.732,
        margin: `${-size * 0.866}px 0 0 ${-size}px`,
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
                                    width: size * 0.8,
                                    height: size,
                                    marginTop: -size / 2,
                                    transformOrigin: "0 50%",
                                    background: wallColor,
                                    border: `2px dashed ${accent}`,
                                    borderLeft: `2px solid ${accent}`,
                                }}
                            />
                        ))}
                        <div ref={lid} style={{ ...hex, background: lidColor, opacity: 0, boxShadow: `inset 0 0 0 4px ${accent}` }} />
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
    lidColor: "#333333",
    accent: "#e8a33d",
    bg: "#4b7042",
    textColor: "#e6e6d6",
    scrollLength: 3.2,
    size: 110,
    line1: "Every box I design starts as a flat drawing.",
    line2: "It folds into a form.",
    line3: "Then it’s made to be opened.",
}

addPropertyControls(FoldHero, {
    bg: { type: ControlType.Color, title: "Background" },
    baseColor: { type: ControlType.Color, title: "Base" },
    wallColor: { type: ControlType.Color, title: "Walls" },
    lidColor: { type: ControlType.Color, title: "Lid" },
    accent: { type: ControlType.Color, title: "Fold lines" },
    textColor: { type: ControlType.Color, title: "Text" },
    scrollLength: { type: ControlType.Number, title: "Scroll length", min: 1.5, max: 6, step: 0.1 },
    size: { type: ControlType.Number, title: "Box size", min: 60, max: 180, step: 5 },
    line1: { type: ControlType.String, title: "Caption 1" },
    line2: { type: ControlType.String, title: "Caption 2" },
    line3: { type: ControlType.String, title: "Caption 3" },
})
