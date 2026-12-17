import { useEffect, useRef, useState } from 'react'
import Page from './Page.jsx'
import Credit from './Credit.jsx'

export default function App() {
  const [tapped, setTapped] = useState(false)
  const [open, setOpen] = useState(false)
  const [gone, setGone] = useState(false)
  const [playing, setPlaying] = useState(false)
  const video = useRef(null)
  const music = useRef(null)

  useEffect(() => {
    document.body.classList.toggle('locked', !open)
    if (!open) return
    const t = setTimeout(() => setGone(true), 1350)
    return () => clearTimeout(t)
  }, [open])

  // fade each block up as it scrolls into view
  useEffect(() => {
    if (!open) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target) } }),
      { threshold: 0.15 },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [open])

  const start = () => {
    setTapped(true)
    // if the film cannot play, do not trap the guest on the cover
    video.current.play().catch(() => setOpen(true))
    music.current.play().catch(() => {})
  }
  const toggleMusic = () => (music.current.paused ? music.current.play().catch(() => {}) : music.current.pause())

  return (
    <>
      {!gone && (
        <div id="gate" className={open ? 'fading' : ''}>
          <video ref={video} id="envelope-video" src="/assets/video/envelope-opening.mp4" poster="/assets/video/envelope-opening-poster.jpg" muted playsInline preload="auto" onEnded={() => setOpen(true)} />
          {!tapped && <button id="open-btn" onClick={start}>Open Invitation</button>}
        </div>
      )}

      <Page open={open} />

      <footer className="credit"><Credit /></footer>

      <button id="music-toggle" className={`${open ? 'show' : ''} ${playing ? '' : 'muted'}`} onClick={toggleMusic} aria-label="Toggle music" aria-pressed={playing}>
        <span className="bar" /><span className="bar" /><span className="bar" />
      </button>
      <audio ref={music} id="bg-music" loop preload="none" src="/assets/audio/nikkah-song.mp3" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    </>
  )
}
