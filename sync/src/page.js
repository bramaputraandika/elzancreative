'use client'

import { useEffect, useRef, useState } from 'react'
import {
  PenTool,
  Menu,
  X,
  LayoutGrid,
  Plus,
  Minus,
  GalleryVerticalEnd,
  Clapperboard,
  Film, WandSparkles, SlidersHorizontal,
  FileImage,
  Check,
  Instagram,
  Tags,
} from 'lucide-react'
import Brama from './Brama'
import Portfolio from './Portfolio'
import { Mark, WhatsApp, Burst, Smile, StudioArt } from './graphics'
import {
  contact,
  instagram,
  displayPhone,
  plans,
  singles,
  faq,
  benefits,
  rupiah,
  totalFor, totalLabel,
  orderText,
  expiry,
  payment,
} from './content.mjs'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const sections = [
  ['beranda', 'Beranda'],
  ['layanan', 'Layanan'],
  ['portofolio', 'Portofolio'],
  ['harga', 'Harga'],
  ['faq', 'FAQ'],
]
const icons = [GalleryVerticalEnd, Film, Clapperboard, WandSparkles, FileImage]
const ribbon = ['Social Media Design', 'Motion Graphic', 'Video Reels', 'Print Design', 'Creative Content']
const brand = (
  <>
    <Mark />
    <span>
      Elzan<span>Creative</span>
    </span>
  </>
)

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef()
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
      if (e.type === 'pointerdown' && !e.target.closest('header')) setOpen(false)
    }
    if (open) {
      document.addEventListener('keydown', close)
      document.addEventListener('pointerdown', close)
      return () => {
        document.removeEventListener('keydown', close)
        document.removeEventListener('pointerdown', close)
      }
    }
  }, [open])
  return (
    <header>
      <div className="wrap header-inner">
        <a
          className="brand"
          href="#beranda"
          onClick={() => setOpen(false)}
          aria-label="Elzan Creative, beranda"
        >
          {brand}
        </a>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Menu utama">
          {sections.map(([key, title]) => (
            <a key={key} data-section={key} href={`#${key}`} onClick={() => setOpen(false)}>
              {title}
            </a>
          ))}
        </nav>
        <div className="head-buttons">
          <a href={contact()} {...external} className="button dark">
            <WhatsApp size={19} />
            Hubungi Kami
          </a>
          <button
            className="hamburger"
            ref={toggle}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="beranda" className="hero">
      <div className="hero-dots" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="eyebrow hero-label">
            <PenTool size={16} strokeWidth={2.4} />
            Studio Desain Grafis
          </div>
          <h1>
            Bikin Brand
            <br />
            Kamu Tampil
            <br />
            <span>Beda.</span>
            <Smile />
          </h1>
          <p>
            Desain feed, story, Reels, dan materi promosi cetak untuk bisnismu mulai dari{' '}
            <b>{rupiah(singles[0].price)}.</b>
          </p>
          <div className="actions">
            <a href="#harga" className="button blue">
              <Tags size={20} />
              Lihat Paket Harga
            </a>
            <a href="#portofolio" className="button line">
              <LayoutGrid size={19} />
              Lihat Karya
            </a>
          </div>
        </div>
        <StudioArt />
      </div>
      <div className="ribbon" aria-hidden="true">
        <div className="track">
          {[0, 1, 2].map((i) => (
            <div key={i}>
              {ribbon.map((item) => (
                <span key={item}>
                  {item}
                  <Burst />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Accordion({ items, services = false }) {
  const [expanded, setExpanded] = useState(services ? 0 : -1)
  return (
    <div className="accordion">
      {items.map(([name, detail], index) => {
        const Icon = icons[index]
        const id = (services ? 'service-' : 'faq-') + index
        const active = expanded === index
        return (
          <div key={name} className={active ? 'item expanded' : 'item'}>
            <h3>
              <button
                aria-expanded={active}
                aria-controls={id}
                onClick={() => setExpanded(active ? -1 : index)}
              >
                {services && (
                  <span className="icon">
                    <Icon size={24} strokeWidth={1.8} />
                  </span>
                )}
                {services && singles[index].startingPrice ? (
                  <span>{name}<span className="service-start">Mulai dari {rupiah(singles[index].price)} per video</span></span>
                ) : name}
                <Plus className="expand-icon" aria-hidden="true" />
              </button>
            </h3>
            <div id={id} className="answer" inert={!active}>
              <div>
                <p>{detail}</p>
                {services && (
                  <a
                    href="#harga"
                    className="inline-link"
                    onClick={() => window.dispatchEvent(new Event('price-single'))}
                  >
                    {singles[index].startingPrice ? 'Lihat harga satuan' : rupiah(singles[index].price) + ' per ' + singles[index].unit}
                  </a>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function Services() {
  return (
    <section id="layanan" className="section">
      <div className="wrap split">
        <div className="intro">
          <div className="eyebrow">Layanan</div>
          <h2>
            Mau bikin
            <br />
            desain <em>apa?</em>
          </h2>
          <p>
            Mulai dari satu unggahan hingga konten harian. Kamu juga bisa pesan desain dengan ukuran khusus.
          </p>
          <a
            className="button line"
            href={contact(
              'Halo Elzan Creative, saya ingin berdiskusi tentang desain dengan ukuran khusus.',
            )}
            {...external}
          >
            <WhatsApp />
            Tanya desain khusus
          </a>
        </div>
        <Accordion services items={singles.map((s) => [s.name, s.description])} />
      </div>
    </section>
  )
}

function Modal({ children, close, type, onKeyDown }) {
  const ref = useRef()
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = prev
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      className={type}
      onKeyDown={onKeyDown}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="dialog-content">
        <button className="close" onClick={close} aria-label="Tutup">
          <X size={21} />
        </button>
        {children}
      </div>
    </dialog>
  )
}

function Benefits({ plan, full }) {
  return (
    <ul className="benefits">
      {benefits(plan, full).map((line) => (
        <li key={line}>
          <Check size={17} strokeWidth={2.4} />
          {line}
        </li>
      ))}
    </ul>
  )
}

function Plans() {
  const [selected, select] = useState(null)
  return (
    <>
      <div className="plans">
        {plans.map((plan) => (
          <article key={plan.name} className={plan.popular ? 'plan popular' : 'plan'}>
            <h3>
              {plan.name}
              {plan.popular && <span>Terlaris</span>}
            </h3>
            <strong className="price">{rupiah(plan.price)}</strong>
            <span className="term">untuk 28 hari</span>
            <Benefits plan={plan} />
            <button
              className="button"
              onClick={() => select(plan)}
              aria-label={`Detail paket ${plan.name}`}
            >
              Detail paket
            </button>
          </article>
        ))}
      </div>
      <p className="note">
        Semua paket berlaku selama 28 hari. Sisa kuota hangus saat masa paket berakhir.
      </p>
      <aside className="custom-plan" aria-labelledby="custom-plan-title">
        <div className="custom-symbol" aria-hidden="true"><SlidersHorizontal size={26} strokeWidth={2} /></div>
        <div className="custom-copy">
          <h3 id="custom-plan-title">Butuh paket khusus?</h3>
          <p>Pilih jenis dan jumlah konten sesuai kebutuhanmu. Harganya bisa kita negosiasikan.</p>
        </div>
        <a className="button blue" href={contact('Halo Brama, saya tertarik dengan paket khusus. Boleh kita diskusikan jenis konten, jumlah, dan harga yang sesuai dengan anggaran saya?')} {...external}>
          <WhatsApp /> Diskusi via WhatsApp
        </a>
      </aside>
      {selected && (
        <Modal close={() => select(null)} type="detail">
          <div className="eyebrow">Paket 28 hari</div>
          <h2 id="dialog-title">{selected.name}</h2>
          <strong className="price">{rupiah(selected.price)}</strong>
          <Benefits plan={selected} full />
          <div className="conditions">
            <p>{expiry}</p>
            <p>{payment}</p>
          </div>
          <a
            className="button blue"
            href={contact(
              `Halo Elzan Creative, saya tertarik dengan paket ${selected.name} untuk 28 hari (${rupiah(selected.price)}). Bisa diskusi lebih lanjut?`,
            )}
            {...external}
          >
            <WhatsApp />
            Pesan via WhatsApp
          </a>
        </Modal>
      )}
    </>
  )
}

function Singles({ amounts, setAmounts }) {
  const total = totalFor(amounts)
  function update(index, delta) {
    setAmounts((current) => current.map((n, i) => (i === index ? Math.max(0, Math.min(99, n + delta)) : n)))
  }
  return (
    <div className="singles">
      {singles.map((item, i) => {
        const Icon = icons[i]
        return (
          <div key={item.name} className="single">
            <div className="single-title">
              <div className="icon">
                <Icon />
              </div>
              <div>
                <h3>{item.name}</h3>
                <small>
                  {item.format} · per {item.unit}
                </small>
              </div>
            </div>
            <div className={item.startingPrice ? 'rate rate-start' : 'rate'}>
              {item.startingPrice && <span>Mulai dari</span>}
              {item.original && <del>{rupiah(item.original)}</del>}
              <strong>{rupiah(item.price)}</strong>
            </div>
            <div className="counter">
              <button
                aria-label={`Kurangi ${item.name}`}
                disabled={!amounts[i]}
                onClick={() => update(i, -1)}
              >
                <Minus size={18} />
              </button>
              <output aria-label={`Jumlah ${item.name}`}>{amounts[i]}</output>
              <button
                aria-label={`Tambah ${item.name}`}
                disabled={amounts[i] >= 99}
                onClick={() => update(i, 1)}
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
        )
      })}
      <div className="cart">
        <div aria-live="polite">
          <span>{totalLabel(amounts)}</span>
          <strong>{rupiah(total)}</strong>
        </div>
        {total > 0 ? (
          <a href={contact(orderText(amounts))} {...external} className="button blue">
            <WhatsApp />
            Pesan via WhatsApp
          </a>
        ) : (
          <p>Gunakan tombol + untuk menambah desain.</p>
        )}
      </div>
    </div>
  )
}

function Prices() {
  const [single, setSingle] = useState(false)
  const [amounts, setAmounts] = useState(singles.map(() => 0))
  useEffect(() => {
    const enableSingle = () => setSingle(true)
    window.addEventListener('price-single', enableSingle)
    return () => window.removeEventListener('price-single', enableSingle)
  }, [])
  return (
    <section id="harga" className="section prices">
      <div className="wrap">
        <div className="center">
          <div className="eyebrow">Harga</div>
          <h2>
            Pilih paket <em>desain.</em>
          </h2>
          <div className="switch" role="group" aria-label="Jenis pesanan">
            <button aria-pressed={!single} onClick={() => setSingle(false)}>
              Paket 28 hari
            </button>
            <button aria-pressed={single} onClick={() => setSingle(true)}>
              Satuan
            </button>
          </div>
        </div>
        {single ? <Singles amounts={amounts} setAmounts={setAmounts} /> : <Plans />}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <>
      <section id="faq" className="section faq">
        <div className="wrap split">
          <div className="intro">
            <div className="eyebrow">FAQ</div>
            <h2>
              Masih ada
              <br />
              <em>pertanyaan?</em>
            </h2>
            <a className="button line" href={contact()} {...external}>
              <WhatsApp />
              Tanya Brama
            </a>
          </div>
          <Accordion items={faq} />
        </div>
      </section>
      <section id="kontak" className="contact">
        <div className="wrap">
          <div className="intro">
            <h2>
              Yuk, ceritakan
              <br />
              ide kamu<em>.</em>
            </h2>
            <a href={contact()} {...external} className="button yellow">
              <WhatsApp />
              Diskusi di WhatsApp
            </a>
          </div>
          <div id="end-anchor" className="anchor">
            <Burst />
          </div>
        </div>
      </section>
      <footer>
        <div className="wrap">
          <a className="brand" aria-label="Elzan Creative, kembali ke atas" href="#beranda">
            {brand}
          </a>
          <div className="social">
            <a href={instagram} {...external}>
              <Instagram size={18} /> @bramaputraandika
            </a>
            <a href={contact()} {...external}>
              <WhatsApp size={18} /> {displayPhone}
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Prices />
        <Contact />
      </main>
      <Brama />
    </>
  )
}
