// Markup of the invitation (Zetron "Copper Leaf Seal", in maroon).
const DIRECTIONS = 'https://www.google.com/maps/search/?api=1&query=Le+Penta+Convention+Centre+Manjakkal'

const Pin = () => (
  <svg className="jpin" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21s7-7.58 7-12a7 7 0 10-14 0c0 4.42 7 12 7 12z" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="12" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

export default function Page() {
  return (
    <>
      <svg className="grain" xmlns="http://www.w3.org/2000/svg">
        <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>

      <div id="gate">
        <img id="envelope-poster" className="gate-poster" src="assets/video/envelope-opening-poster.jpg" alt="" />
        <video id="envelope-video" src="assets/video/envelope-opening.mp4" poster="assets/video/envelope-opening-poster.jpg" muted playsInline preload="auto" />
        <div className="gate-veil" />
        <button id="open-btn" aria-label="Open invitation">Open Invitation</button>
      </div>

      <div id="page">
        <section id="hero">
          <div className="inner">
            <div className="bismillah reveal">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>
            <div className="monogram reveal">R  |  S</div>
            <h1 className="hero-names reveal">RINZIYA <span className="hero-amp">&amp;</span> SHAHBAS</h1>
            <div className="hero-tagline reveal">Forever begins here</div>
            <div className="hero-date reveal">04 . 04 . 2027</div>
          </div>
          <div className="scroll-cue reveal"><span>↓</span>SCROLL TO DISCOVER</div>
          <div className="butterfly bfly-drift" style={{ top: '16%', right: '12%', width: '34px' }} id="bfly-hero" />
        </section>

        <section id="invitation">
          <div className="bg-band top" />
          <div className="bg-band bottom" />
          <div className="inner">
            <p className="invite-lead reveal">Together with their families,<br />you are warmly invited to the</p>
            <div className="invite-caps reveal">Wedding Ceremony</div>
            <p className="invite-lead reveal" style={{ marginBottom: 0 }}>of</p>
            <h2 className="invite-name reveal">Rinziya</h2>
            <p className="invite-lineage reveal">Daughter of <b>Ashraf</b> &amp; <b>Shahanas</b></p>
            <div className="divider reveal" />
            <div className="invite-caps reveal">With</div>
            <h2 className="invite-name reveal">Shahbas</h2>
            <p className="invite-lineage reveal">Son of <b>Haris</b> &amp; <b>Shahara</b></p>
          </div>
        </section>

        <section id="two-souls">
          <div className="inner">
            <div className="ts-eyebrow reveal">Two Souls</div>
            <figure className="arch-photo reveal">
              <img src="assets/photos/together.jpg" alt="Rinziya and Shahbas" width="764" height="1280" loading="lazy" />
            </figure>
            <div className="ts-name ts-name-line reveal">Rinziya <span className="ts-amp">&amp;</span> Shahbas</div>
          </div>
          <div className="butterfly" style={{ bottom: '7%', left: '8%', width: '28px' }} id="bfly-souls" />
        </section>

        <section id="nikkah">
          <div className="inner">
            <div className="nikkah-title reveal">The Wedding</div>
            <div className="nikkah-day reveal">04</div>
            <div className="nikkah-month reveal">April</div>
            <div className="nikkah-year reveal">2027</div>
            <div className="nikkah-time reveal">Sunday · 11:30 AM</div>
            <div className="nikkah-venue reveal">Le Penta<br />Convention Centre</div>
            <div className="nikkah-loc reveal">Manjakkal</div>
            <a className="btn reveal" href={DIRECTIONS} target="_blank" rel="noopener noreferrer">View Location</a>
          </div>
          <div className="butterfly" style={{ top: '12%', left: '14%', width: '30px' }} id="bfly-nikkah" />
        </section>

        <section id="journey">
          <div className="bg-band top" />
          <div className="bg-band bottom" />
          <div className="inner">
            <div className="journey-eyebrow reveal">Event Journey</div>
            <div className="divider reveal" />
            <div className="jline">
              <div className="jstop reveal">
                <div className="jstop-card">
                  <span className="jnum">01</span>
                  <div className="jdate">03 April 2027</div>
                  <div className="jevent">Mehandi</div>
                  <div className="jplace">Saturday · 7:00 PM<br />Groom&rsquo;s Home</div>
                </div>
              </div>
              <div className="jconnector reveal" />
              <div className="jstop reveal">
                <div className="jstop-card">
                  <span className="jnum">02</span>
                  <div className="jdate">04 April 2027</div>
                  <div className="jevent">Wedding</div>
                  <div className="jplace">Sunday · 11:30 AM<br />Le Penta Convention Centre<br />Manjakkal</div>
                  <a className="btn jbtn" href={DIRECTIONS} target="_blank" rel="noopener noreferrer"><Pin /> Get Directions</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="teaser">
          <div className="inner">
            <div className="teaser-eyebrow reveal">A Celebration<br />Awaits</div>
            <figure className="arch-photo reveal">
              <img src="assets/photos/yes.jpg" alt="Rinziya and Shahbas with a bouquet" width="895" height="1600" loading="lazy" />
            </figure>
            <p className="teaser-whisper reveal">We can&rsquo;t wait to celebrate with you.</p>
          </div>
        </section>

        <section id="closing">
          <div className="inner">
            <div className="butterfly" style={{ position: 'relative', margin: '0 auto 28px', width: '32px' }} id="bfly-closing" />
            <div className="closing-names reveal">Rinziya &amp; Shahbas</div>
            <div className="closing-date reveal">04 . 04 . 2027</div>
            <div className="closing-tag reveal">Forever begins here</div>
          </div>
        </section>
      </div>

      <button id="music-toggle" className="muted" aria-label="Toggle music" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect className="bar" x="4" y="10" width="3" height="10" rx="1" fill="currentColor" />
          <rect className="bar" x="10.5" y="6" width="3" height="14" rx="1" fill="currentColor" />
          <rect className="bar" x="17" y="12" width="3" height="8" rx="1" fill="currentColor" />
        </svg>
      </button>

      <audio id="bg-music" loop preload="none" src="assets/audio/nikkah-song.mp3" />
    </>
  )
}
