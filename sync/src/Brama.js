'use client'

import { useLayoutEffect, useRef } from 'react'
import { contact } from './content.mjs'
import { Silhouette, WhatsApp } from './graphics'

const clamp = (x) => Math.max(0, Math.min(1, x))
const smooth = (n) => n * n * (3 - 2 * n)
const lerp = (a, b, t) => a + (b - a) * t

// One persistent layer, with two measured anchors. All scroll frames are transform-only
// for the portrait. Layout is measured again when content or the viewport changes.
export default function Brama() {
  const avatar = useRef(null)
  useLayoutEffect(() => {
    const el = avatar.current
    const intro = document.getElementById('hero-anchor')
    const end = document.getElementById('end-anchor')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const bounds = (node) => {
      const { width, left, bottom } = node.getBoundingClientRect()
      return { width, x: left + width / 2, y: bottom + window.scrollY }
    }
    const art = intro.parentElement
    let start,
      finish,
      vh,
      vw,
      current,
      raf = 0,
      links,
      activeKey,
      lastTime,
      animatedY
    function draw(time) {
      raf = 0
      const target = Math.max(window.scrollY, 0)
      // Ease coarse mouse-wheel steps without slowing ordinary touch scrolling.
      const dt = Math.min(50, time - (lastTime || time - 16))
      lastTime = time
      if (animatedY == null || reduce.matches || Math.abs(target - animatedY) < 0.4) {
        animatedY = target
      } else {
        animatedY = lerp(animatedY, target, 1 - Math.exp(-dt / 48))
        schedule()
      }
      const y = animatedY
      const small = vw < 760
      const mini = small ? 54 : Math.min(72, Math.max(59, vw * 0.054))
      const travel = Math.min(vh * 0.57, start.width * 0.7)
      const departure = Math.max(0, start.y - start.width - (small ? vh * 0.34 : 125))
      let p = smooth(clamp((y - departure) / travel))
      let q = smooth(clamp((y + vh - finish.y + finish.width * 0.8) / (finish.width * 0.8)))
      if (reduce.matches) {
        p = +(p > 0.52)
        q = +(q > 0.58)
      }
      let x, bottom, width
      const margin = small ? 13 : Math.max(15, (vw - 1500) / 2)
      const restingX = vw - mini / 2 - margin
      const drift = reduce.matches ? 0 : Math.sin(y / 175)
      // On wider screens, follow the open right margin as each section passes.
      const wide = vw >= 1240 && !reduce.matches
      const lift = { layanan: 0.08, portofolio: 0.33, harga: 0.11, faq: 0.27 }
      let offset = 0
      if (wide) {
        for (const item of links) {
          const phase = smooth(clamp((y + vh * 0.7 - item.y) / (vh * 0.57)))
          offset = lerp(offset, lift[item.key] || 0, phase)
        }
      }
      const restingY = vh * (1 - offset) - (small ? 21 : 30) - drift * 8
      const round = p * (1 - q)
      if (p < 1) {
        width = lerp(start.width, mini, 1 - Math.pow(1 - p, 1.45))
        x = lerp(start.x, restingX, p)
        bottom = lerp(start.y - target, restingY, p * p * p)
      } else {
        width = lerp(mini, finish.width, q)
        x = lerp(restingX, finish.x, q)
        bottom = lerp(restingY, finish.y - target, q)
      }
      const ratio = width / 600
      el.style.transform = `translate3d(${x - width / 2}px, ${bottom - width}px, 0) scale(${ratio})`
      if (current !== round) {
        current = round
        el.style.setProperty('--round', `${smooth(clamp(round * 3.2)) * 50}%`)
        el.style.setProperty('--ring', `${(3 * smooth(clamp(round * 2.25))) / ratio}px`)
        el.style.setProperty('--blue-opacity', smooth(clamp(round * 3)))
        el.style.setProperty('--zoom', 1 + round * 0.76)
        el.classList.toggle('travelling', round > 0.012)
        art.style.setProperty('--leave', 1 - smooth(clamp(p * 2.35)))
        const ready = round > 0.97
        el.classList.toggle('docked', ready)
        el.tabIndex = ready ? 0 : -1
        el.setAttribute('aria-hidden', String(!ready))
      }
      if (!el.style.visibility) {
        el.style.visibility = 'visible'
        intro.style.visibility = 'hidden'
      }
      const active = links.findLast((item) => y + vh * 0.32 >= item.y)
      if (activeKey === active?.key) return
      activeKey = active?.key
      for (const { link, key } of links) {
        if (active?.key === key) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      }
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(draw)
    }
    function measure() {
      vw = document.documentElement.clientWidth
      vh = window.innerHeight
      start = bounds(intro)
      finish = bounds(end)
      links = Array.from(document.querySelectorAll('#nav a[data-section]'), (link) => {
        const key = link.dataset.section
        return { link, key, y: document.getElementById(key).getBoundingClientRect().top + window.scrollY }
      })
      schedule()
    }
    const observer = new ResizeObserver(measure)
    document.querySelectorAll('main > section, header, footer').forEach((el) => observer.observe(el))
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    reduce.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      reduce.removeEventListener('change', schedule)
    }
  }, [])

  return (
    <>
      <Silhouette />
      <a
        className="brama"
        ref={avatar}
        aria-hidden="true"
        tabIndex={-1}
        aria-label="Konsultasi dengan Brama via WhatsApp"
        href={contact()}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="portrait-frame">
          <img
            src="./assets/brama3d.png"
            alt="Brama dari Elzan Creative"
            width="1024"
            height="1536"
            fetchPriority="high"
            draggable="false"
          />
        </div>
        <span className="mini-whatsapp">
          <WhatsApp size={152} />
        </span>
      </a>
    </>
  )
}
