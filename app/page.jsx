import Link from 'next/link';
import { Frame, Nav, Motion, Arrow } from '@/components/Chrome';
import StageClient from '@/components/StageClient';
import DemoForm from '@/components/DemoForm';

const PROJECTS = [
  {
    id: 'sar',
    model: 'sar',
    discipline: 'RF payload',
    stage: ['dev', 'Development stage'],
    title: 'SAR Payload',
    sub: 'Dual-polarized X-band antenna array',
    desc: 'A planar microstrip patch array sized for a LEO microsatellite, with a scalable path to larger apertures.',
    parts: [['Microsatellite bus', 'LEO'], ['Ground plane', ''], ['Dielectric substrate', ''], ['Radiating patches', '8 × 8 · H/V'], ['Solar wings', '× 2']],
    hot: 3,
    spec: [['Configuration', '8 × 8, 64-element planar array'], ['Frequency', 'X-band, ~9.65 GHz'], ['Polarization', 'Dual, H / V'], ['Platform', 'LEO microsatellite'], ['Status', 'Development stage, not flight-qualified']],
    photo: ['/images/projects/sar-clean.jpg', 'Design render of the 8 × 8 array on its microsatellite.'],
  },
  {
    id: 'msctt',
    model: 'dish',
    discipline: 'Ground segment',
    stage: ['dev', 'Design baseline'],
    title: 'MSCTT',
    sub: 'Modular S/X-band satellite ground terminal',
    desc: 'A tracking terminal for LEO passes, combining the antenna mount, RF chain and mission software in one modular design.',
    parts: [['Foundation & pedestal', ''], ['Azimuth turntable', ''], ['Elevation yoke', 'two-axis'], ['Reflector', 'Ø 3 m'], ['Feed & struts', 'S / X']],
    hot: 1,
    spec: [['Reflector', '3 m, two-axis tracking'], ['Bands', 'S / X'], ['Processing', 'SDR · FPGA · edge computing'], ['Pointing', 'Closed-loop, GNSS timing'], ['Operations', 'Mission software, secure remote ops']],
    photo: ['/images/projects/ground-station.jpg', 'CAD model of the terminal on its two-axis mount.'],
  },
  {
    id: 'bsorc',
    model: 'bsorc',
    discipline: 'Infrastructure',
    stage: ['prop', 'Proposed'],
    title: 'BSORC',
    sub: 'Balochistan Space Operations & Research Centre',
    desc: 'A proposed terrestrial centre for mission support and research. It is a ground facility, not an orbital station.',
    parts: [['Operations building', ''], ['Lattice tower', ''], ['Equipment deck', ''], ['Tracking antenna', ''], ['Radome', 'geodesic']],
    hot: 3,
    spec: [['Research', 'Space science & technology R&D'], ['Operations', 'Ground-side mission support'], ['Data', 'Processing, analysis & visualization'], ['People', 'Training & technology validation']],
    photo: ['/images/projects/radome.jpg', 'Concept model of the radome node and tracking dish.'],
  },
  {
    id: 'robot',
    model: 'robot',
    discipline: 'Robotics',
    stage: ['built', 'Latest build'],
    title: 'Quadruped + LiDAR',
    sub: 'Autonomous mapping platform',
    desc: 'A four-legged robot fitted with a custom LiDAR and sensor mount, used to build maps and navigate on its own.',
    parts: [['Quadruped platform', ''], ['Legs', '× 4'], ['Custom sensor mount', 'in-house'], ['LiDAR', 'mapping'], ['Camera head', '']],
    hot: 2,
    spec: [['Platform', 'Quadruped (legged) robot'], ['Sensing', 'LiDAR + onboard camera'], ['Integration', 'Custom-designed sensor mount'], ['Function', 'Autonomous mapping & navigation']],
    photo: ['/images/projects/robot-dog.jpg', 'The robot in the lab with its custom LiDAR mount.'],
  },
];

const SERVICES = [
  ['Satellite Systems & Ground Terminals', 'Payload interfaces, tracking ground terminals and the data pipeline from pass to archive.', ['Ground terminal design', 'Tracking & pointing', 'Telemetry & data reception', 'Mission operations software']],
  ['Radar & Antenna Arrays', 'Antenna and array engineering from EM modelling through fabrication and RF measurement.', ['Microstrip patch arrays', 'Dual-polarized design', 'CAD & EM simulation', 'RF test & validation']],
  ['Autonomous Robotics', 'Robots that sense, map and move on their own, with sensor integration and control software built in-house.', ['Sensor mounts & integration', 'LiDAR mapping', 'Autonomous navigation', 'Field deployment']],
  ['AI Software & Intelligent ERP', 'Models built into the systems we ship, and an ERP that suggests next steps, flags risk and automates routine work.', ['Computer vision & prediction', 'Mission & sensor data', 'Finance, inventory, HR & sales', 'Workflow automation']],
];

const pad = (n) => String(n).padStart(2, '0');

export default function Home() {
  return (
    <>
      <Frame />
      <Nav />
      <main id="top">
        {/* ---------- SHEET: general arrangement ---------- */}
        <section className="hero" data-sheet="General arrangement" data-stage="Aerox system">
          <h1>
            <span className="ln"><span>From orbit</span></span>
            <span className="ln"><span style={{ '--d': '0.12s' }}>to <em>ground.</em></span></span>
          </h1>
          <StageClient className="hero-stage" model="hero" label="3D model of the MSCTT ground terminal tracking a satellite pass">
            <p className="callout" style={{ left: '62%', top: '18%' }}><i /> <b>SAR-01</b> <span>LEO pass · X-band</span></p>
            <p className="callout" style={{ left: '61%', top: '47%' }}><i /> <b>Ø 3 m reflector</b> <span>S / X feed</span></p>
            <p className="callout" style={{ left: '58%', top: '70%' }}><i /> <b>Two-axis mount</b> <span>closed-loop tracking</span></p>
          </StageClient>
          <div className="hero-foot" data-reveal style={{ '--d': '0.35s' }}>
            <p className="lede">We design SAR antenna arrays, satellite ground terminals and autonomous robots, and build the AI software and intelligent ERP that connect them into one working system.</p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-teal">Book a Demo <Arrow /></a>
              <a href="#projects" className="btn">See the hardware</a>
            </div>
          </div>
        </section>

        {/* ---------- SHEET: one team ---------- */}
        <section className="sheet" id="about" data-sheet="One team" data-stage="RF · Robotics · AI">
          <p className="about-statement" data-reveal>
            Aerox designs the antennas that talk to satellites, the terminals that track them, the robots that map the ground, and the software that turns their data into decisions. <em>One team, so every part is drawn to fit the next.</em>
          </p>
          <table className="dtable" data-reveal>
            <thead><tr><th>Discipline</th><th>What we do</th><th>Tools</th></tr></thead>
            <tbody>
              <tr><td>RF</td><td>Antenna arrays, ground-segment RF chains and signal processing, from EM simulation to bench measurement.</td><td>Phased arrays · S/X-band · SDR · FPGA</td></tr>
              <tr><td>Robotics</td><td>Autonomous platforms with custom sensor integration, perception and control software.</td><td>Legged robots · LiDAR · Navigation</td></tr>
              <tr><td>AI</td><td>Models that detect, forecast and decide, plus an intelligent ERP that runs the operation around them.</td><td>Computer vision · Forecasting · ERP</td></tr>
            </tbody>
          </table>
        </section>

        {/* ---------- NIGHT SHEET: mission chain ---------- */}
        <section className="sheet night" id="program" data-sheet="SUPARCO × Resolve" data-stage="Proposed collaboration">
          <div className="chain-head">
            <div data-reveal>
              <span className="status prop">Proposed collaboration</span>
              <h2 className="h2">SUPARCO × Resolve</h2>
              <p className="lede" style={{ marginTop: 22 }}>A space technology and orbital research architecture that links a hosted SAR payload, a ground terminal and a research centre into one mission data chain.</p>
            </div>
            <blockquote className="chain-quote" data-reveal style={{ '--d': '0.1s' }}>
              “Our objective is to contribute technology layers that can integrate with Pakistan’s evolving space and orbital research ecosystem.”
              <cite>Program statement</cite>
            </blockquote>
          </div>
          <div className="chain" data-progress>
            <svg viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
              <path className="track" d="M0 30 H1000" />
              <path className="signal" pathLength="1" d="M0 30 H1000" />
            </svg>
            {[
              ['Space', 'Orbital Platform', 'Hosted science and technology payloads'],
              ['Sense', 'SAR Payload', 'Dual-polarized X-band array'],
              ['Connect', 'MSCTT', 'Tracking, telemetry and data reception'],
              ['Learn', 'BSORC', 'Operations, research and data analysis'],
            ].map(([k, t, d], i) => (
              <div className="node" key={t} data-at={(i * 0.3).toFixed(2)}>
                <span className="mono">{k}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <p className="loop mono"><span>Sense → Connect → Operate → <b>Learn</b></span><span>Each mission result feeds the next experiment</span></p>
        </section>

        {/* ---------- SHEETS: projects ---------- */}
        <section className="sheet" id="projects" style={{ paddingBottom: 0 }}>
          <div className="projects-head">
            <h2 className="h2" data-reveal>Built by Aerox</h2>
            <p className="lede" data-reveal style={{ '--d': '0.1s' }}>Each project is listed with its real stage of development. Scroll a sheet and its model comes apart into the parts we design.</p>
          </div>
          {PROJECTS.map((p, idx) => (
            <article className={`project${idx % 2 ? ' flip' : ''}`} id={p.id} key={p.id} data-sheet={p.title} data-stage={p.stage[1]} aria-labelledby={`${p.id}-t`}>
              <StageClient className="stage" model={p.model} label={`Exploded 3D model of the ${p.title}`}>
                <span className="stage-note">Illustrative model · not to scale</span>
              </StageClient>
              <div className="info">
                <div className="meta mono" data-reveal><span>{p.discipline}</span><span className={`status ${p.stage[0]}`}>{p.stage[1]}</span></div>
                <h3 id={`${p.id}-t`} data-reveal>{p.title}</h3>
                <p className="sub" data-reveal>{p.sub}</p>
                <p className="desc" data-reveal>{p.desc}</p>
                <table className="parts" data-reveal>
                  <caption>Parts in the exploded view</caption>
                  <tbody>
                    {p.parts.map(([name, note], i) => (
                      <tr key={name} className={i === p.hot ? 'hot' : ''}>
                        <td><span className="balloon">{i + 1}</span></td>
                        <td>{name}</td>
                        <td>{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <dl className="spec" data-reveal>
                  {p.spec.map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                  ))}
                </dl>
                <figure className="refphoto" data-reveal>
                  <img src={p.photo[0]} alt="" loading="lazy" />
                  <figcaption>{p.photo[1]}</figcaption>
                </figure>
              </div>
            </article>
          ))}
        </section>

        {/* ---------- SHEET: services as parts list ---------- */}
        <section className="sheet" id="services" data-sheet="Services" data-stage="Design → Operate">
          <div className="projects-head">
            <h2 className="h2" data-reveal>End-to-end, from first drawing to daily operation</h2>
            <p className="lede" data-reveal style={{ '--d': '0.1s' }}>We take responsibility for the whole lifecycle, so the hardware, the data and the software are designed to fit together.</p>
          </div>
          <div className="lifecycle" data-reveal>
            <div><b>Design</b><span>CAD, EM simulation, system architecture</span></div>
            <div><b>Build</b><span>Fabrication and in-house integration</span></div>
            <div><b>Integrate</b><span>Hardware, data and software as one</span></div>
            <div><b>Operate</b><span>Mission software and daily operation</span></div>
          </div>
          <table className="bom">
            <thead><tr><th>Item</th><th>Service</th><th>Scope</th><th>Includes</th></tr></thead>
            <tbody>
              {SERVICES.map(([t, d, list], i) => (
                <tr key={t} data-reveal style={{ '--d': `${i * 0.06}s` }}>
                  <td><span className="balloon">{i + 1}</span></td>
                  <td><h3>{t}</h3></td>
                  <td className="what">{d}</td>
                  <td><ul>{list.map((l) => <li key={l}>{l}</li>)}</ul></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* ---------- SHEET: event ---------- */}
        <section className="sheet" id="event" data-sheet="FYP’ee to Founder" data-stage="Registration open">
          <div className="event">
            <div data-reveal>
              <span className="status dev">Registration open</span>
              <h2 className="h2" style={{ marginTop: 22 }}>FYP’ee to Founder</h2>
              <p className="by mono">Presented by Aerox ERP · Aerox Expo</p>
              <p className="lede">Turn your final-year project into a startup. Pitch to investors over three rounds, meet working founders and leave with a QR-verified certificate.</p>
              <div className="hero-actions">
                <a className="btn btn-teal" href="https://aerox-fyp-to-startup.vercel.app/register.html?type=candidate" target="_blank" rel="noopener">Get your pass <Arrow /></a>
                <a className="btn" href="https://aerox-fyp-to-startup.vercel.app/" target="_blank" rel="noopener">View event</a>
              </div>
            </div>
            <ol className="flow" data-reveal style={{ '--d': '0.1s' }}>
              {[['Bring your project', 'Final-year build'], ['Pitch round one', 'Investor panel'], ['Pitch round two', 'Feedback & refine'], ['Final round', 'Back new startups'], ['Connect', 'Founders & mentors']].map(([b, s], i) => (
                <li key={b}><span className="balloon">{i + 1}</span><b>{b}</b><span>{s}</span></li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- NIGHT SHEET: contact ---------- */}
        <section className="sheet night" id="contact" data-sheet="Contact" data-stage="Book a Demo" data-hide-tb>
          <div className="contact">
            <div data-reveal>
              <h2 className="h2">Got a mission?<br /><em>Let’s launch it.</em></h2>
              <p className="lede">Tell us what you need to build, track, map or automate. We’ll reply with how we would approach it and what a demo would cover.</p>
              <div className="direct">
                <a href="mailto:aeroxerp@gmail.com"><span>aeroxerp@gmail.com</span><span className="mono">Email ↗</span></a>
                <a href="https://www.linkedin.com/company/https-tally.so-r-zxgjgk-utm_source-ig&utm_medium-social&utm_content-link_in_bio&fbclid-paznrzaas0nud/" target="_blank" rel="noopener"><span>Aerox ERP</span><span className="mono">LinkedIn ↗</span></a>
                <a href="https://www.instagram.com/aerox.erp/" target="_blank" rel="noopener"><span>@aerox.erp</span><span className="mono">Instagram ↗</span></a>
              </div>
            </div>
            <DemoForm />
          </div>
          <footer className="foot-bar">
            <a href="#top" className="brand"><img src="/images/aerox-logo.svg" alt="" />AEROX <small>ERP</small></a>
            <nav aria-label="Footer">
              <a href="#projects">Projects</a><a href="#services">Services</a><a href="#event">Event</a>
              <span>© 2026 Aerox ERP · From orbit to ground</span>
            </nav>
          </footer>
        </section>
      </main>
      <Motion />
    </>
  );
}
