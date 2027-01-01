'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { Images, LayoutGrid, Rows2, X, ZoomIn } from 'lucide-react'
import { behance, projects } from './projects.mjs'
import { Design } from './Design'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const years = ['Semua', ...new Set(projects.map((project) => project.year))]

function BehanceMark() {
  return (
    <svg viewBox="0 0 34 22" width="26" aria-hidden="true" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M1 2h9.6c4.1 0 6.2 1.8 6.2 4.7 0 1.8-.8 3.2-2.6 3.9 2.3.6 3.5 2.3 3.5 4.6 0 3.7-2.8 5.8-7 5.8H1zm4.4 3.6v3.8h4.5c1.8 0 2.7-.7 2.7-2s-1-1.8-2.7-1.8zm0 7v4.8h4.9c2 0 3.1-.8 3.1-2.4 0-1.7-1.1-2.4-3.1-2.4zM21 2h9v2.3h-9zM33 15H22.8c.1 2.1 1.4 3.3 3.5 3.3 1.4 0 2.6-.7 3-1.6h3.5c-.8 3.1-3.6 4.6-6.7 4.6-4.4 0-7.4-3-7.4-7.4 0-4.3 3.1-7.4 7.3-7.4 4.6 0 7.4 3.4 7 8.5zm-10.2-2.5H29c-.2-2-1.4-3-3-3s-3 .9-3.2 3z"
      />
    </svg>
  )
}

function ProjectGallery({ project, close }) {
  const dialog = useRef(null)
  const pane = useRef(null)
  const [current, setCurrent] = useState(0)
  const [overview, setOverview] = useState(false)
  const count = project.images.length

  useLayoutEffect(() => {
    const element = dialog.current
    const opener = document.activeElement
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    element.showModal()
    return () => {
      element.close()
      document.body.style.overflow = originalOverflow
      opener?.focus({ preventScroll: true })
    }
  }, [])

  function show(index) {
    const i = Math.max(0, Math.min(count - 1, index))
    setCurrent(i)
    if (overview) setOverview(false)
    else pane.current.scrollTo({ top: pane.current.children[i].offsetTop, behavior: 'instant' })
  }

  useLayoutEffect(() => {
    const viewport = pane.current
    const item = viewport.children[current]
    if (overview) {
      viewport.scrollTop = Math.max(0, item.offsetTop - 20)
      item.focus({ preventScroll: true })
    } else {
      viewport.scrollTop = item.offsetTop
      viewport.focus({ preventScroll: true })
    }
  }, [overview])

  function onScroll(e) {
    if (overview) return
    const el = e.currentTarget
    const target = el.scrollTop + Math.min(el.clientHeight * 0.32, el.clientWidth * 0.5)
    const index = Array.from(el.children).findLastIndex((item) => item.offsetTop <= target)
    const last = el.scrollHeight - el.clientHeight - el.scrollTop < 2
    setCurrent(last ? count - 1 : Math.max(0, index))
  }

  return (
    <dialog
      className="project-modal"
      ref={dialog}
      aria-labelledby="project-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault()
          show(current + (e.key === 'ArrowRight' ? 1 : -1))
        }
      }}
    >
      <div className="gallery-shell">
        <div className="gallery-top">
          <div>
            <h2 id="project-title">{project.name}</h2>
            <span>Brama Putra Andika · {project.date}</span>
          </div>
          <a aria-label="Buka proyek di Behance" className="behance-link" href={project.url} {...external}>
            <BehanceMark />
            <span>Behance</span>
          </a>
          <button aria-label="Tutup galeri" onClick={close} className="close">
            <X size={21} />
          </button>
        </div>
        <div
          ref={pane}
          onScroll={onScroll}
          className={overview ? 'gallery-pane contact-sheet' : 'gallery-pane sequence'}
          aria-label={overview ? 'Pilih desain' : 'Semua gambar dalam proyek'}
          role="region"
          tabIndex={0}
        >
          {project.images.map(([width, height], i) => {
            const src = project.file(i)
            const label = `${project.name}, gambar ${i + 1} dari ${count}`
            return overview ? (
              <button key={i} onClick={() => show(i)} aria-label={label} aria-current={current === i}>
                <Design src={src} width={width} height={height} alt="" loading="lazy" decoding="async" />
                <span>{i + 1}</span>
              </button>
            ) : (
              <figure key={i}>
                <Design
                  alt={label}
                  width={width}
                  height={height}
                  src={src}
                  loading={i === current ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </figure>
            )
          })}
        </div>
        <div className="gallery-bottom">
          <button
            type="button"
            className="gallery-layout"
            aria-label={overview ? 'Tampilan gulir' : 'Tampilan kisi'}
            aria-pressed={overview}
            onClick={() => setOverview(!overview)}
          >
            {overview ? <Rows2 size={18} /> : <LayoutGrid size={18} />}
            {overview ? 'Gulir' : 'Kisi'}
          </button>
          <div className="gallery-steps">
            <button onClick={() => show(current - 1)} disabled={current === 0}>
              Sebelumnya
            </button>
            <span aria-live="polite">
              {current + 1} / {count}
            </span>
            <button onClick={() => show(current + 1)} disabled={current === count - 1}>
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

export default function Portfolio() {
  const [year, setYear] = useState(years[0])
  const [project, setProject] = useState(null)
  const selected = projects.filter((item) => year === years[0] || item.year === year)
  return (
    <section id="portofolio" className="section portfolio">
      <div className="wrap">
        <div className="eyebrow">Portofolio</div>
        <div className="portfolio-heading">
          <h2>
            Karya <em>Brama.</em>
          </h2>
          <a className="behance-link" href={behance} {...external}>
            <BehanceMark />
            Profil Behance
          </a>
        </div>
        <div className="portfolio-bar">
          <div className="year-filter" role="group" aria-label="Tahun publikasi">
            {years.map((value) => (
              <button key={value} onClick={() => setYear(value)} aria-pressed={value === year}>
                {value}
              </button>
            ))}
          </div>
          <p aria-live="polite">
            {selected.length} proyek · {selected.reduce((n, p) => n + p.images.length, 0)} gambar
          </p>
        </div>
        <div className={selected.length % 5 === 0 ? 'work-grid all-works' : 'work-grid'}>
          {selected.map((item) => (
            <button
              key={item.id}
              className="work"
              onClick={() => setProject(item)}
              aria-haspopup="dialog"
              aria-label={`Buka ${item.name}, ${item.images.length} gambar`}
            >
              <div className="work-cover">
                <img
                  className="artwork"
                  src={item.cover}
                  alt={item.alt}
                  loading="lazy"
                  width="808"
                  height="632"
                />
                <span>
                  <ZoomIn size={22} />
                </span>
              </div>
              <strong>{item.name}</strong>
              <div className="work-info">
                <span>{item.date}</span>
                <span>
                  <Images size={16} aria-hidden="true" />
                  {item.images.length} gambar
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
      {project && <ProjectGallery project={project} close={() => setProject(null)} />}
    </section>
  )
}
