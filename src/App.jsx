import { useState, useEffect } from 'react'

const C = {
  obsidian:  '#0C0A06',
  deep:      '#171410',
  stone:     '#242018',
  stoneMid:  '#302A1E',
  gold:      '#C4924A',
  goldLight: '#DEAF72',
  goldDim:   '#7A5A28',
  cream:     '#F0E6CC',
  creamDim:  '#A89C82',
  jade:      '#2A6048',
  jadeLight: '#3E8A65',
  ochre:     '#7A3220',
  ochreLight:'#A04428',
}

const NAV_ITEMS = [
  { id: 'opening',      label: 'Opening' },
  { id: 'chamber-one',  label: 'Chamber I' },
  { id: 'chamber-two',  label: 'Chamber II' },
  { id: 'chamber-three',label: 'Chamber III' },
  { id: 'chamber-four', label: 'Chamber IV' },
  { id: 'chamber-five', label: 'Chamber V' },
]

const TIMELINE = [
  { year: '24,000 BP',  text: 'Bluefish Caves, Yukon — Cut-marked bones; oldest confirmed N. American archaeological site' },
  { year: '23,000 BP',  text: 'White Sands, New Mexico — Human footprints; earliest unequivocal evidence in the Americas' },
  { year: '18,500 BP',  text: 'Monte Verde, Chile — Confirmed human settlement at the southern tip of South America' },
  { year: '11,500 BP',  text: 'Luzia, Brazil — Fully modern female skeleton; genetically indigenous to the Americas' },
  { year: '~4,000 BCE', text: 'LSU Mounds, Baton Rouge, Louisiana — Oldest known mound complex in North America' },
  { year: '3,500 BCE',  text: 'Watson Brake, Louisiana — Eleven interconnected mounds built by hunter-gatherers' },
  { year: '2,850 BCE',  text: 'Callacpuma, Peru — Circular megalithic ceremonial plaza; sacred mirrors; pre-farming builders' },
  { year: '2,750 BCE',  text: 'Caral, Peru — First monumental city of the Americas; Staff God cosmology fully formed' },
  { year: '1,700 BCE',  text: 'Poverty Point, Louisiana — The City of the Great Eagle; predates the Olmec civilization' },
  { year: '1,500 BCE',  text: 'Olmec emerge, Mesoamerica — The civilization mainstream history calls "the beginning"' },
]

const WORLDS = [
  { name: 'Hanan Pacha', meaning: 'Upper World', elements: 'Stars · Sun · Moon\nAncestors · Cosmic Order', bg: C.stone },
  { name: 'Kay Pacha',   meaning: 'Middle World', elements: 'Humanity · Earthly Life\nCommunity · Present Time', bg: `${C.jade}28` },
  { name: 'Ukhu Pacha',  meaning: 'Inner World',  elements: 'Waters · Earth\'s Womb\nTransformation · Memory', bg: `${C.ochre}1A` },
]

const TRIAD = [
  { emoji: '🐆', role: 'Earth Current', name: 'THE JAGUAR',  color: C.ochreLight, desc: 'Ground force. Night wisdom. The power that moves through darkness, knowing what lies beneath ordinary perception.' },
  { emoji: '🐍', role: 'The Flow Between', name: 'THE SERPENT', color: C.jadeLight, desc: 'Water. Blood. Lightning. The living current that transforms and connects all realms — the bridge between earth and sky.' },
  { emoji: '🦅', role: 'Sky Current',   name: 'THE EAGLE',   color: C.goldLight,  desc: 'Solar intelligence. Vision from above. Consciousness that perceives the full pattern — cycle, cosmos, and sacred order.' },
]

export default function App() {
  const [active, setActive] = useState('opening')

  useEffect(() => {
    const onScroll = () => {
      const ids = NAV_ITEMS.map(n => n.id)
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && el.getBoundingClientRect().top <= 80) {
          setActive(ids[i])
          return
        }
      }
      setActive('opening')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div style={{ background: C.obsidian, minHeight: '100vh', color: C.cream }}>

      {/* ── HERO ── */}
      <header
        id="opening"
        style={{
          background: `linear-gradient(180deg, ${C.deep} 0%, ${C.obsidian} 100%)`,
          borderBottom: `1px solid ${C.stoneMid}`,
          padding: '64px 24px 56px',
          textAlign: 'center',
        }}
      >
        <span style={{ display: 'block', fontSize: '10px', letterSpacing: '5px', color: C.jade, textTransform: 'uppercase', marginBottom: '24px' }}>
          Module I · The Codex · An Introductory Lesson
        </span>

        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(24px, 5vw, 46px)', fontWeight: 400, color: C.goldLight, lineHeight: 1.25, marginBottom: '16px', letterSpacing: '1px' }}>
          The Sacred Sanctuary<br />of the Sentient Living Soul
        </h1>

        <p style={{ fontSize: '12px', letterSpacing: '3px', color: C.creamDim, textTransform: 'uppercase', marginBottom: '36px' }}>
          Ancient American Cosmological Intelligence
        </p>

        <div style={{ width: '60px', height: '1px', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`, margin: '0 auto 36px' }} />

        <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'left' }}>
          <p style={{ fontSize: '16px', lineHeight: '2', color: C.cream, marginBottom: '20px' }}>
            There is a land that existed before all the names given to it by those who came to claim it.
            Before "America." Before "New World." Before any designation born of conquest or cartography.
            This land was ancient — and its people were already living, building, knowing, and remembering
            for tens of thousands of years before a single European ship crossed the Atlantic.
          </p>
          <p style={{ fontSize: '16px', lineHeight: '2', color: C.cream, marginBottom: '20px' }}>
            This lesson is not a conclusion. It is an <em>opening</em> — an invitation to enter a way of
            seeing that reconnects the physical record of ancient stone and earth with the deepest questions
            of human consciousness: What did these peoples know? How did they encode that knowledge in stone,
            earth, and sky? And how does it speak to us directly — personally — right now?
          </p>
          <p style={{ fontSize: '17px', lineHeight: '2', color: C.goldLight, fontStyle: 'italic', textAlign: 'center', marginTop: '12px' }}>
            Welcome. The temple is open.
          </p>
        </div>
      </header>

      {/* ── STICKY NAV ── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: `${C.deep}F2`, backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${C.stoneMid}`,
        display: 'flex', overflowX: 'auto',
        padding: '0 12px', gap: 0,
        scrollbarWidth: 'none',
      }}>
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => go(item.id)}
            style={{
              padding: '14px 14px',
              background: 'none', border: 'none',
              borderBottom: active === item.id ? `2px solid ${C.gold}` : '2px solid transparent',
              color: active === item.id ? C.goldLight : C.creamDim,
              fontSize: '10px', letterSpacing: '2px',
              textTransform: 'uppercase', cursor: 'pointer',
              whiteSpace: 'nowrap', fontFamily: 'inherit',
              transition: 'color 0.2s, border-color 0.2s',
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* ── CHAMBER I — TIMELINE ── */}
      <Section id="chamber-one" eyebrow="Chamber I" title="The Timeline They Don't Teach" sub="Human Presence in the Americas: The Deep Record">

        <ImageSlot label="White Sands Footprint Excavation  /  Bluefish Caves, Yukon  /  Monte Verde, Chile" />

        <Body>
          The conventional academic narrative has long placed the first Americans at approximately
          13,000 years ago — the so-called Clovis First model. That model is now officially
          abandoned by the scholarly community, but it has not been honestly replaced in standard
          education with what the archaeological record actually reveals.
        </Body>
        <Body>
          Human footprints at White Sands, New Mexico have been dated to 23,000 years before
          present. Cut-marked bones at Bluefish Caves, Yukon date to 24,000 years. Human remains
          confirmed at Monte Verde, Chile date to 18,500 years — meaning people were already at
          the southern tip of South America long before the official entry date. For them to be
          there, they had to travel through North America far earlier still. That is a mathematical
          certainty, not a theory.
        </Body>
        <Body>
          What fills the gap between that ancient presence and the Olmec (who mainstream history
          calls "the beginning") is not emptiness. It is 20,000 years of human civilization,
          sacred science, and ancestral memory — much of it encoded in the earth mounds, sacred
          sites, and oral traditions of the peoples of this land.
        </Body>

        <div style={{ marginBottom: '32px' }}>
          <p style={{ fontSize: '10px', letterSpacing: '4px', color: C.jade, textTransform: 'uppercase', marginBottom: '20px' }}>
            The Documented Archaeological Record
          </p>
          {TIMELINE.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '14px', marginBottom: '14px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '11px', color: C.gold, letterSpacing: '0.5px', minWidth: '100px', paddingTop: '2px', flexShrink: 0 }}>
                {item.year}
              </span>
              <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: C.jade, marginTop: '7px', flexShrink: 0 }} />
              <span style={{ fontSize: '13px', color: C.creamDim, lineHeight: '1.6' }}>{item.text}</span>
            </div>
          ))}
        </div>

        <Quote>
          "The Olmec are not the beginning. They are the <em>recorded</em> beginning —
          and there is a profound difference between those two things."
        </Quote>

      </Section>

      {/* ── CHAMBER II — COSMOLOGICAL TRANSMISSION ── */}
      <Section id="chamber-two" eyebrow="Chamber II" title="The Cosmological Transmission" sub="Six Thousand Years of One Teaching">

        <ImageSlot label="Staff God Comparison: Caral  /  Chavín de Huántar  /  Gateway of the Sun, Tiwanaku" />

        <Body>
          At the Caral civilization in Peru — 4,750 years ago — something extraordinary was already
          fully formed. The oldest known sacred figure in the Americas had been carved: a being
          standing at the center of all worlds, holding two staffs, embodying the principle of
          duality in perfect balance. Sky in one hand. Earth in the other. This is the <em>Staff God</em>.
        </Body>
        <Body>
          The Staff God appears at Caral (2,750 BCE), at Chavín de Huántar (900 BCE), at Tiwanaku
          (500 CE), and across Mesoamerica in the feathered serpent traditions of the Olmec, Maya,
          and Aztec. This is a documented transmission — a cosmological science carried forward
          through 4,000 years of Andean civilization and north through the Americas through trade,
          movement, and cultural relationship.
        </Body>
        <Body>
          The framework that underlies this entire tradition is the Andean three-world cosmology —
          a complete model of reality understood as three interconnected domains in constant
          relationship. The Staff God stands precisely where all three meet: the <em>axis mundi</em>,
          the living center of all existence.
        </Body>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1px', background: C.stoneMid, border: `1px solid ${C.stoneMid}`, borderRadius: '3px', overflow: 'hidden', marginBottom: '32px' }}>
          {WORLDS.map((w, i) => (
            <div key={i} style={{ background: w.bg, padding: '20px 12px', textAlign: 'center' }}>
              <span style={{ display: 'block', fontFamily: "'Cinzel', serif", fontSize: '11px', color: C.goldLight, letterSpacing: '1.5px', marginBottom: '8px' }}>{w.name}</span>
              <span style={{ display: 'block', fontSize: '12px', color: C.cream, fontStyle: 'italic', marginBottom: '10px' }}>{w.meaning}</span>
              <span style={{ display: 'block', fontSize: '11px', color: C.creamDim, lineHeight: '1.7', whiteSpace: 'pre-line' }}>{w.elements}</span>
            </div>
          ))}
        </div>

        <Body>
          The two staffs held by the Staff God are not weapons. They are the poles of reality —
          sky and earth, creation and transformation — held in conscious balance. The message
          repeated across 4,000 years is consistent: the universe is not divided into separate
          parts. Everything is connected through a living order, and humanity's role is to stand
          consciously at the center of that order.
        </Body>

        <Quote>
          "The Staff God was not merely a religious icon. It was a visual equation: Human + Earth + Sky + Water + Time = Harmony.
          It was a science of relationship — and it endured for four thousand years because it was true."
        </Quote>

      </Section>

      {/* ── CHAMBER III — SACRED ARCHITECTURE ── */}
      <Section id="chamber-three" eyebrow="Chamber III" title="Sacred Architecture as Conscious Technology" sub="Stone, Earth, and Sky as a Unified System">

        <ImageSlot label="LSU Mounds, Baton Rouge  /  Watson Brake aerial  /  Poverty Point — City of the Great Eagle" />

        <Body>
          The mound-building tradition of North America is among the least understood chapters in
          American history. The LSU Campus Mounds in Baton Rouge, Louisiana — dated to approximately
          4,000–3,000 BCE — are among the oldest monumental constructions in North America, older
          than Stonehenge and contemporaneous with the early Egyptian dynasties.
        </Body>
        <Body>
          Watson Brake, Louisiana (3,500 BCE): eleven mounds connected by ridges in an oval
          arrangement, built by mobile hunter-gatherers who were not supposed to have the social
          organization for monumental construction. And yet they built it — which tells us that the
          drive to organize sacred space in alignment with cosmic principles precedes agriculture,
          cities, and all the markers mainstream history uses to define "civilization."
        </Body>
        <Body>
          Poverty Point (1,700–1,100 BCE) — which deserves to be called by what it was, the City of
          the Great Eagle — consists of massive C-shaped earthwork ridges aligned to solar events,
          covering nearly a square mile, with a central bird-shaped mound pointing to the summer
          solstice sunset. It predates the Olmec. The Serpent Mound of the Adena culture in Ohio
          stretches a quarter mile — a serpent in earth form, its coiled body encoding astronomical
          knowledge visible only from above.
        </Body>

        <ImageSlot label="Sacsayhuaman polygonal masonry  /  Ollantaytambo, Sacred Valley" />

        <Body>
          In the Andes, the polygonal masonry at sites including Sacsayhuaman and Ollantaytambo
          demonstrates precision so extraordinary that individual stones weighing hundreds of tons
          interlock without mortar across irregular polygonal faces — each stone a unique shape,
          each fitting its neighbors without gaps. These sites are aligned to solstices, equinoxes,
          and specific stellar events. They are not merely buildings. They are instruments for
          interaction with cosmic time.
        </Body>

        {[
          { region: 'North America — Mississippi Valley', method: 'Earth as geometric memory field', desc: 'LSU Mounds, Watson Brake, Poverty Point: land shaped into sacred diagram, aligned to horizon and cosmos. The intelligence is not in cutting stone — it is in organizing the landscape itself into structured sacred space.' },
          { region: 'Mesoamerica',                       method: 'Architecture as cosmic time machine', desc: 'Pyramidal structures encoding calendrical precision; feathered serpent symbolism unifying earth and sky knowledge; astronomical alignment systems of extraordinary accuracy.' },
          { region: 'The Andes',                         method: 'Stone as unified living surface', desc: 'Polygonal masonry behaving as one continuous organism — structure as philosophy, precision as spiritual statement. Aligned to solstice, equinox, and stellar events.' },
        ].map((item, i) => (
          <div key={i} style={{ background: C.stone, border: `1px solid ${C.stoneMid}`, padding: '18px 20px', marginBottom: '12px', borderRadius: '2px' }}>
            <span style={{ display: 'block', fontSize: '10px', letterSpacing: '2px', color: C.jade, textTransform: 'uppercase', marginBottom: '6px' }}>{item.region}</span>
            <span style={{ display: 'block', fontSize: '14px', color: C.goldLight, fontStyle: 'italic', marginBottom: '8px' }}>{item.method}</span>
            <span style={{ display: 'block', fontSize: '13px', color: C.creamDim, lineHeight: '1.7' }}>{item.desc}</span>
          </div>
        ))}

        <Quote>
          "Architecture is never just building. It is always a memory system, a coordination system,
          and a cosmological expression. The building IS the teaching."
        </Quote>

      </Section>

      {/* ── CHAMBER IV — THE GREAT SYNTHESIS ── */}
      <Section id="chamber-four" eyebrow="Chamber IV" title="The Great Synthesis" sub="Jaguar · Serpent · Eagle: Duality in Motion">

        <ImageSlot label="Olmec Were-Jaguar  /  La Venta Stela 19  /  Feathered Serpent, Teotihuacan" />

        <Body>
          Across the entire hemisphere — in Olmec stone, Andean textile, Maya codex, Aztec temple,
          Adena earthwork, and Mississippian copper plate — three animals carry the same teaching.
          They are not separate symbols. They are a <em>system</em>: a complete map of reality
          encoded in animal form, transmitted across cultures and millennia with extraordinary
          consistency.
        </Body>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '32px' }}>
          {TRIAD.map((item, i) => (
            <div key={i} style={{ background: C.stone, border: `1px solid ${item.color}30`, borderTop: `3px solid ${item.color}`, padding: '20px 14px', textAlign: 'center', borderRadius: '2px' }}>
              <span style={{ display: 'block', fontSize: '28px', marginBottom: '10px' }}>{item.emoji}</span>
              <span style={{ display: 'block', fontSize: '9px', letterSpacing: '2px', color: C.creamDim, textTransform: 'uppercase', marginBottom: '6px' }}>{item.role}</span>
              <span style={{ display: 'block', fontSize: '11px', color: item.color, fontFamily: "'Cinzel', serif", letterSpacing: '1px', marginBottom: '12px' }}>{item.name}</span>
              <span style={{ display: 'block', fontSize: '12px', color: C.creamDim, lineHeight: '1.6' }}>{item.desc}</span>
            </div>
          ))}
        </div>

        <Body>
          The feathered serpent — Quetzalcoatl to the Aztec, Kukulkan to the Maya, Amaru in the
          Andes — synthesizes all three currents into one living principle. The serpent body carries
          the earth current. The feathers carry the sky current. The combined being is the axis
          mundi made animate — the living transmission between all worlds.
        </Body>
        <Body>
          This synthesis gives the land its oldest recorded name: <em>Amaruca</em> — Land of the
          Feathered Serpent. Not a label imposed from outside, but a cosmological statement about
          the nature of this land and what it holds. The name itself is a teaching. It says: this
          is the place where earth wisdom and sky wisdom meet and flow as one.
        </Body>

        <ImageSlot label="Quetzalcoatl, Aztec  /  Kukulkan, Maya  /  Amaru, Andean tradition" />

        <Quote>
          "From Callacpuma's anthracite mirrors (4,850 BCE) to the Inca ceque lines (1,400 CE) —
          one science. One principle. Six thousand years. One teaching encoded in stone, earth,
          and sky across an entire hemisphere. This is not coincidence. This is transmission."
        </Quote>

      </Section>

      {/* ── CHAMBER V — THE SACRED SANCTUARY ── */}
      <Section id="chamber-five" eyebrow="Chamber V" title="The Sacred Sanctuary of the Sentient Living Soul" sub="Knowledge of Self as the Living Application">

        <ImageSlot label="[ Sacred ceremonial space — your image here ]" />

        <Body>
          Everything encoded in these ancient sites — the three worlds, the axis mundi, the
          feathered serpent, the sacred geometry, the astronomical alignment — points ultimately
          toward one teaching. It points toward the self.
        </Body>
        <Body>
          The human being is not separate from the cosmos. You stand at the intersection of all
          worlds. Within you is the earth current of the jaguar — the instinctual knowing, the
          grounded power. Within you is the sky current of the eagle — the perceiving consciousness,
          the long view. Within you is the serpentine flow that connects them — the living energy
          that transforms and moves between all states of being.
        </Body>
        <Body>
          The axis mundi is not a monument in the Andes. It is the living center of your own
          being. What these ancient builders carved in stone, aligned to stars, and raised from
          earth — they were carving a map of the human self in its fully realized form.
        </Body>

        <Body>
          The oral traditions that survived colonization — carried by grandmothers, by elders, by
          those who refused to forget — hold the living pulse of this knowledge. Not in academic
          texts. In memory. In ceremony. In the quiet insistence of people who knew, across
          generations: we are older than what they taught in school. We come from something
          profound. We carry something that cannot be taken.
        </Body>

        <div style={{ background: `linear-gradient(135deg, ${C.jade}22, ${C.stone})`, border: `1px solid ${C.jade}33`, borderRadius: '4px', padding: '36px 28px', textAlign: 'center', marginTop: '36px', marginBottom: '32px' }}>
          <p style={{ fontSize: '10px', letterSpacing: '4px', color: C.jade, textTransform: 'uppercase', marginBottom: '20px' }}>
            The Invitation
          </p>
          <p style={{ fontSize: '17px', lineHeight: '2', color: C.cream, fontStyle: 'italic', marginBottom: '20px' }}>
            The Sacred Sanctuary of the Sentient Living Soul is not a building.<br />
            It is the recognition that the soul itself is the sanctuary —<br />
            ancient, sacred, and continuously alive.
          </p>
          <div style={{ width: '40px', height: '1px', background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)`, margin: '0 auto 20px' }} />
          <p style={{ fontSize: '17px', lineHeight: '2', color: C.cream, fontStyle: 'italic', marginBottom: '20px' }}>
            The wisdom of the ancestors is not behind us.<br />
            It is within us — waiting to be remembered.
          </p>
          <p style={{ fontSize: '18px', color: C.goldLight, fontFamily: "'Cinzel', serif", letterSpacing: '1px', marginTop: '12px' }}>
            The temple door is open.<br />The journey has begun.
          </p>
        </div>

      </Section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: '48px 24px', textAlign: 'center', borderTop: `1px solid ${C.stoneMid}` }}>
        <span style={{ display: 'block', fontSize: '28px', color: C.goldDim, marginBottom: '16px' }}>✦</span>
        <p style={{ fontSize: '10px', letterSpacing: '3px', color: C.creamDim, textTransform: 'uppercase', lineHeight: '2' }}>
          The Codex · Sight Beyond Sight Solutions<br />
          Sacred Sanctuary of the Sentient Living Soul<br />
          Module I — The Opening of the Temple
        </p>
      </footer>

    </div>
  )
}

/* ── SUB-COMPONENTS ── */

function Section({ id, eyebrow, title, sub, children }) {
  return (
    <section
      id={id}
      style={{
        maxWidth: '740px',
        margin: '0 auto',
        padding: '60px 24px',
        borderBottom: `1px solid ${C.stoneMid}`,
      }}
    >
      <span style={{ display: 'block', fontSize: '10px', letterSpacing: '4px', color: C.jade, textTransform: 'uppercase', marginBottom: '14px' }}>
        {eyebrow}
      </span>
      <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: 'clamp(20px, 3.5vw, 32px)', fontWeight: 400, color: C.goldLight, lineHeight: 1.3, marginBottom: '8px' }}>
        {title}
      </h2>
      <p style={{ fontSize: '12px', letterSpacing: '2px', color: C.creamDim, textTransform: 'uppercase', marginBottom: '28px' }}>
        {sub}
      </p>
      <div style={{ width: '36px', height: '1px', background: C.goldDim, marginBottom: '28px' }} />
      {children}
    </section>
  )
}

function Body({ children }) {
  return (
    <p style={{ fontSize: '16px', lineHeight: '2', color: C.cream, marginBottom: '24px' }}>
      {children}
    </p>
  )
}

function Quote({ children }) {
  return (
    <div style={{ borderLeft: `3px solid ${C.gold}`, paddingLeft: '20px', margin: '8px 0 32px', fontStyle: 'italic', fontSize: '15px', color: C.goldLight, lineHeight: '1.8' }}>
      {children}
    </div>
  )
}

function ImageSlot({ label, src, alt }) {
  if (src) {
    return (
      <figure style={{ margin: '0 0 28px' }}>
        <img
          src={src}
          alt={alt || label}
          style={{
            display: 'block',
            width: '100%',
            borderRadius: '3px',
            border: `1px solid ${C.stoneMid}`,
          }}
        />
        {label && (
          <figcaption style={{ fontSize: '11px', letterSpacing: '1px', color: C.creamDim, textAlign: 'center', marginTop: '10px', lineHeight: '1.6' }}>
            {label}
          </figcaption>
        )}
      </figure>
    )
  }

  return (
    <div style={{
      background: C.stone,
      border: `1px dashed ${C.stoneMid}`,
      borderRadius: '3px',
      padding: '28px 16px',
      textAlign: 'center',
      color: C.creamDim,
      fontSize: '11px',
      letterSpacing: '1px',
      lineHeight: '1.6',
      marginBottom: '28px',
      minHeight: '90px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      📷 {label}
    </div>
  )
}
