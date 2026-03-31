"use client"

import { useEffect, useRef, useState } from "react"
import Logo from "@/components/Logo"

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", fn, { passive: true })
    return () => window.removeEventListener("scroll", fn)
  }, [])
  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[var(--color-background)]/90 backdrop-blur-xl border-b border-white/[0.05] py-4" : "py-7"}`}>
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 group">
          <Logo size={28} className="group-hover:scale-105 transition-transform duration-200" />
          <span className="text-[13px] font-black tracking-[0.15em] uppercase" style={{color: '#ff6b35'}}>OVER</span>
          <span className="text-[13px] font-black tracking-[0.15em] uppercase" style={{color: '#35b5ff'}}>CORRECT</span>
        </a>
        <div className="hidden md:flex items-center gap-10 text-[12px] text-[var(--color-muted)] font-bold tracking-widest uppercase">
          <a href="#cycle" className="hover:text-white transition-colors duration-200">Cycle</a>
          <a href="#patterns" className="hover:text-white transition-colors duration-200">Patterns</a>
          <a href="#break" className="hover:text-white transition-colors duration-200">Break</a>
        </div>
        <a href="https://x.com/OVERCORRECT_sol" target="_blank" rel="noopener noreferrer"
          className="text-[12px] font-black tracking-[0.15em] uppercase px-5 py-2 border-2 hover:bg-white hover:text-black transition-all duration-200"
          style={{borderColor: '#ff6b35', color: '#ff6b35'}}>
          Follow
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden">
      {/* Two competing glows — the tug of war */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full blur-[300px] animate-ping-slow pointer-events-none" style={{backgroundColor: '#ff6b35'}} />
      <div className="absolute bottom-[-10%] left-[-5%] w-[450px] h-[450px] rounded-full blur-[280px] animate-ping-slow pointer-events-none" style={{backgroundColor: '#35b5ff', animationDelay: '2s'}} />

      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-8 w-full">
        <div className="label animate-fade-up delay-1 mb-6" style={{color: '#ff6b35'}}>The Infinite Correction</div>

        {/* Deliberately misaligned title — the overcorrection visual */}
        <div className="animate-fade-up delay-2">
          <h1 className="display-xl" style={{color: '#ff6b35', transform: 'translateX(-8px)'}}>SELL</h1>
          <h1 className="display-xl text-white/10 ml-12 -mt-2">———</h1>
          <h1 className="display-xl" style={{color: '#35b5ff', transform: 'translateX(16px)', marginTop: '-0.05em'}}>BUY</h1>
          <h1 className="display-xl text-white/10 ml-12 -mt-2">———</h1>
          <h1 className="display-xl" style={{color: '#ff6b35', transform: 'translateX(-4px)', marginTop: '-0.05em'}}>SELL.</h1>
        </div>

        <div className="mt-12 max-w-md animate-fade-up delay-3">
          <p className="body-lg">Every panic sell is followed by a panic buy. Every panic buy sets up the next panic sell. You aren&apos;t trading. You&apos;re oscillating.</p>
        </div>

        <div className="mt-10 animate-fade-up delay-4 flex items-center gap-6">
          <a href="#cycle" className="text-sm font-black tracking-[0.12em] uppercase px-7 py-3.5 text-black hover:opacity-90 transition-opacity duration-200" style={{backgroundColor: '#ff6b35'}}>
            See the cycle
          </a>
          <a href="#patterns" className="text-sm text-[var(--color-muted)] hover:text-white transition-colors duration-200">
            The patterns →
          </a>
        </div>
      </div>
    </section>
  )
}

function Cycle() {
  const { ref, visible } = useInView()
  return (
    <section id="cycle" ref={ref} className="py-28 md:py-40">
      <div className="section-divider mb-28 md:mb-40" />
      <div className={`max-w-[1200px] mx-auto px-6 lg:px-8 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="label mb-6" style={{color: '#35b5ff'}}>The Cycle</div>
            <h2 className="display-lg">Every move<br />creates<br /><span style={{color: '#ff6b35'}}>the next</span><br /><span style={{color: '#35b5ff'}}>mistake.</span></h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 flex flex-col gap-8 pt-2">
            <p className="body-lg">You sold at the bottom to stop the bleeding. That felt right. Then it bounced. You bought back at the top to not miss the recovery. Then it dropped again.</p>
            <p className="body-lg">OVERCORRECT isn&apos;t about making the wrong call. It&apos;s about making the right call at the wrong time, in the wrong size, for the wrong reasons — because the previous call went wrong.</p>
            <p className="body-lg">It&apos;s not a mistake. It&apos;s a feedback loop. The chart isn&apos;t moving your emotions. Your emotions are moving your chart.</p>
            <div className="accent-line" style={{backgroundColor: '#ff6b35'}} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Patterns() {
  const { ref, visible } = useInView()
  const items = [
    { num: "01", col: '#ff6b35', title: "The Panic Exit", text: "You sell to protect yourself from further loss. The protection arrives too late. The damage is already done, and now you're out of position for the recovery." },
    { num: "02", col: '#35b5ff', title: "The FOMO Entry", text: "You buy back in because you can't watch it go up without you. You enter at the top of the bounce. The correction finds you fully positioned." },
    { num: "03", col: '#ff6b35', title: "The Double Down", text: "You buy more on the way down to lower your average. The average keeps lowering because the position keeps falling. The hole gets deeper." },
    { num: "04", col: '#35b5ff', title: "The Capitulation", text: "Eventually you stop. Not because you found balance, but because there's nothing left to overcorrect with. That silence is what OVERCORRECT calls wisdom." },
  ]
  return (
    <section id="patterns" ref={ref} className="py-28 md:py-40 bg-[var(--color-surface)]">
      <div className={`max-w-[1200px] mx-auto px-6 lg:px-8 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="label mb-4" style={{color: '#ff6b35'}}>The Patterns</div>
        <h2 className="display-lg mb-20">Four stages<br /><span style={{color: '#35b5ff'}}>you know.</span></h2>
        <div>
          {items.map((item, i) => (
            <div key={i} className="group border-t border-white/[0.05] py-10 md:py-14">
              <div className="grid md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-1 text-xs font-black tracking-widest pt-1" style={{color: item.col}}>{item.num}</div>
                <h3 className="md:col-span-4 display-md group-hover:opacity-100 opacity-60 transition-opacity duration-300" style={{color: item.col}}>{item.title}</h3>
                <p className="md:col-span-5 md:col-start-7 body-lg">{item.text}</p>
              </div>
            </div>
          ))}
          <div className="border-t border-white/[0.05]" />
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  return (
    <div className="py-12 overflow-hidden select-none">
      <div className="flex whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 animate-[marquee_18s_linear_infinite] items-center gap-0">
            {["SELL ", "BUY ", "SELL ", "BUY ", "SELL ", "BUY ", "SELL ", "BUY ", "SELL ", "BUY "].map((t, i) => (
              <span key={i} className="text-6xl md:text-8xl font-black tracking-tight px-6" style={{color: i % 2 === 0 ? 'rgba(255,107,53,0.08)' : 'rgba(53,181,255,0.08)'}}>{t}</span>
            ))}
          </div>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  )
}

function Break() {
  const { ref, visible } = useInView()
  return (
    <section id="break" ref={ref} className="py-28 md:py-40">
      <div className="section-divider mb-28 md:mb-40" />
      <div className={`max-w-[1200px] mx-auto px-6 lg:px-8 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="max-w-3xl">
          <div className="label mb-6" style={{color: '#35b5ff'}}>The Break</div>
          <h2 className="display-lg mb-10">Stop.<br /><span style={{color: '#ff6b35'}}>Just stop.</span></h2>
          <div className="space-y-8">
            <p className="body-lg">The opposite of overcorrect isn&apos;t undercorrect. It&apos;s not correcting at all. It&apos;s sitting with the discomfort of being wrong without immediately trying to undo it.</p>
            <p className="body-lg">OVERCORRECT exists because this is the hardest thing to do. We&apos;re built to act, to fix, to respond. The market punishes the responders and rewards the waiters. We celebrate both — because the responders are honest.</p>
          </div>
          <div className="mt-12 flex gap-3">
            <div className="accent-line" style={{backgroundColor: '#ff6b35'}} />
            <div className="accent-line" style={{backgroundColor: '#35b5ff'}} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Join() {
  const { ref, visible } = useInView()
  return (
    <section ref={ref} className="py-28 md:py-40 bg-[var(--color-surface)]">
      <div className={`max-w-[1200px] mx-auto px-6 lg:px-8 text-center transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <h2 className="display-lg mb-6">Done<br /><span style={{color: '#ff6b35'}}>oscillating?</span></h2>
        <p className="body-lg max-w-md mx-auto mb-12">Come find the others who also can&apos;t stop moving. We can sit still together for a while.</p>
        <a href="https://x.com/OVERCORRECT_sol" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-3 text-sm font-black tracking-[0.15em] uppercase text-black px-8 py-4 hover:opacity-90 transition-opacity duration-200"
          style={{backgroundColor: '#ff6b35'}}>
          <span>𝕏</span><span>Follow on X</span>
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.04] py-8 px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Logo size={20} />
          <span className="text-[11px] font-black tracking-[0.2em] uppercase" style={{color: '#ff6b35'}}>OVER</span>
          <span className="text-[11px] font-black tracking-[0.2em] uppercase" style={{color: '#35b5ff'}}>CORRECT</span>
        </div>
        <p className="text-xs text-[var(--color-muted)]">© 2026 OVERCORRECT. Every trade is a reaction to the last one.</p>
      </div>
    </footer>
  )
}

export default function Page() {
  return (
    <main className="noise">
      <Nav /><Hero /><Cycle /><Patterns /><Marquee /><Break /><Join /><Footer />
    </main>
  )
}
