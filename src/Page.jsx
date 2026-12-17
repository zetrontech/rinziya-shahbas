// The invitation itself: minimal ivory and maroon, groom's name first (groom's-side function).
const DIRECTIONS = 'https://www.google.com/maps/search/?api=1&query=Le+Penta+Convention+Centre+Manjakkal'

const Rule = () => <div className="rule reveal" aria-hidden="true"><i /></div>

export default function Page({ open }) {
  return (
    <main id="page" className={open ? 'visible' : ''}>
      <section id="hero">
        <img className="sprig tl" src="/assets/art/sprig-tl.webp" alt="" />
        <img className="sprig br" src="/assets/art/sprig-br.webp" alt="" />
        <div className="arch">
          <p className="bismillah reveal">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
          <h1 className="names reveal">Shahbas<span>&amp;</span>Rinziya</h1>
          <Rule />
          <p className="date reveal">04 · 04 · 2027</p>
          <p className="small reveal">Manjakkal</p>
        </div>
      </section>

      <section id="invitation">
        <p className="lead reveal">Together with their families,<br />we invite you to the wedding of</p>
        <h2 className="person reveal">Shahbas</h2>
        <p className="parents reveal">Son of Haris &amp; Shahara</p>
        <p className="amp reveal">&amp;</p>
        <h2 className="person reveal">Rinziya</h2>
        <p className="parents reveal">Daughter of Ashraf &amp; Shahanas</p>
      </section>

      <section id="events">
        <Rule />
        <article className="event reveal">
          <h3>Mehandi</h3>
          <p className="when">Saturday, 3 April 2027<br />7:00 PM</p>
          <p className="where">Groom&rsquo;s Home</p>
        </article>
        <Rule />
        <article className="event reveal">
          <h3>Wedding</h3>
          <p className="when">Sunday, 4 April 2027<br />11:30 AM</p>
          <p className="where">Le Penta Convention Centre<br />Manjakkal</p>
          <a className="btn" href={DIRECTIONS} target="_blank" rel="noopener noreferrer">View Location</a>
        </article>
        <Rule />
      </section>

      <section id="photos">
        <figure className="photo reveal"><img src="/assets/photos/together.jpg" alt="Shahbas and Rinziya" width="764" height="1280" loading="lazy" /></figure>
        <figure className="photo reveal"><img src="/assets/photos/yes.jpg" alt="Shahbas and Rinziya with a bouquet" width="895" height="1600" loading="lazy" /></figure>
      </section>

      <section id="closing">
        <p className="lead reveal">We can&rsquo;t wait to<br />celebrate with you</p>
        <p className="sign reveal">Shahbas &amp; Rinziya</p>
        <img className="sprig br" src="/assets/art/sprig-br.webp" alt="" loading="lazy" />
      </section>
    </main>
  )
}
