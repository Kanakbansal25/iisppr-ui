import { useState } from 'react';

const aboutItems = [
  { icon: '⏱️', title: 'Program Duration', desc: '36–50 hours of immersive learning across 60 days. A rigorous journey of persistence and depth.' },
  { icon: '📅', title: 'Class Dates', desc: 'Commencing the 1st week of September. Accessible globally via our online platform.' },
  { icon: '🕒', title: 'Class Timings', desc: 'Designed for professionals: evening sessions, limited to 3 impact-filled classes per week.' },
];

const why = [
  { icon: '📊', title: 'Curated Datasets', desc: 'Access to exclusive public datasets and real-world policy case studies.' },
  { icon: '🎯', title: 'Applied Focus', desc: 'Rigorous training specifically tailored for policy and governance contexts.' },
  { icon: '🌍', title: 'Globally Recognized', desc: 'A certification trusted by institutions across academia and government.' },
  { icon: '👥', title: 'Small Cohorts', desc: 'Intimate learning environments for personalized 1-on-1 guidance.' },
  { icon: '💻', title: 'No Prior Coding', desc: 'Designed for policy professionals — learn without needing a CS background.' },
  { icon: '🏅', title: 'Mentorship Access', desc: 'Direct guidance from faculty practicing in academia and policy.' },
];

const modules = [
  { n: '01', title: 'Critical, Not Just Technical', desc: 'We go beyond definitions — unpacking power, participation, and systemic failures.' },
  { n: '02', title: 'Global and Local Lens', desc: 'From AI governance to grassroots movements — understand how global trends impact your everyday life.' },
  { n: '03', title: 'Practical Skills You Can Use', desc: 'Master tools like data interpretation, ethnography, and policy brief writing to influence real change.' },
  { n: '04', title: 'Communicate With Impact', desc: 'From crafting persuasive briefs to writing academic research — develop skills that resonate.' },
];

const audience = [
  { icon: '📈', title: 'Data Analysts & Researchers', desc: 'Strengthen quantitative skills for evidence-based analysis, forecasting, and impact evaluation.' },
  { icon: '🎓', title: 'Graduate Students', desc: 'Aspiring to careers in public policy, governance, or advanced data analytics.' },
  { icon: '🔍', title: 'Development Practitioners', desc: 'Working with public datasets, social impact metrics, and field research.' },
  { icon: '💡', title: 'Social Entrepreneurs', desc: 'Innovators designing data-driven interventions for social good.' },
];

const faculty = [
  { name: 'Dr. Areiba Arif', role: 'Assistant Professor', org: 'Jindal Global Business School', initial: 'AA' },
  { name: 'Prof. (Dr.) Syed Shariq Husain', role: 'Assistant Professor', org: 'Jindal School of Government and Public Policy', initial: 'SH' },
  { name: 'Dr. Faiz Noor Khan Yusufi', role: 'Assistant Professor', org: 'Aligarh Muslim University', initial: 'FY' },
];

const curriculum = [
  { n: '01', e: '📝', t: 'Understanding & Writing a Literature Review', d: 'Foundations, types & conducting steps.' },
  { n: '02', e: '🔍', t: 'Searching Relevant Literature', d: 'Academic databases & search strategies.' },
  { n: '03', e: '📂', t: 'Organizing & Analyzing Literature', d: 'Synthesis techniques & software integration.' },
  { n: '04', e: '✍️', t: 'Writing the Literature Review', d: 'Structure, clarity & peer review methods.' },
  { n: '05', e: '✅', t: 'Revising & Finalizing', d: 'Editing techniques & academic integrity.' },
  { n: '06', e: '🚶', t: 'Entering the Field', d: 'Qualitative ethics & rapport building.' },
  { n: '07', e: '❓', t: 'Developing a Research Question', d: 'Identifying gaps & formulating questions.' },
  { n: '08', e: '🎤', t: 'Interview Methodologies', d: 'Structured, semi-structured & design logic.' },
  { n: '09', e: '🧪', t: 'Pilot Studies & Instruments', d: 'Testing questionnaires & feedback loops.' },
  { n: '10', e: '🗺️', t: 'Ethnographic Research Principles', d: 'Participant observation & field notes.' },
  { n: '11', e: '📋', t: 'Report Submission & Feedback', d: 'Peer review & revision strategies.' },
  { n: '12', e: '🧬', t: 'Grounded Theory Application', d: 'Theoretical frameworks & data coding.' },
  { n: '13', e: '📁', t: 'Case Study Research Method', d: 'Design, collection & fieldwork analysis.' },
  { n: '14', e: '🗣️', t: 'Discourse Analysis', d: 'Principles, practices & textual analysis.' },
  { n: '15', e: '📖', t: 'Narrative Analysis', d: 'Data collection & research applications.' },
];

const faqs = [
  { q: 'Who is this course for?', a: 'Designed for students, young professionals, aspiring researchers, activists, and curious citizens — especially from the Global South — who want to understand how public policy shapes the world and how to engage with it critically.' },
  { q: 'Do I need prior knowledge of Field Research?', a: 'No prior background required. We start from the basics but quickly build towards critical thinking, practical tools, and global case studies.' },
  { q: 'What is the duration and format of the course?', a: '36 hours of structured learning delivered through live and recorded lectures, real-world examples, and practical assignments — learn at your own pace.' },
  { q: 'Will I get a certificate?', a: 'Yes. Upon successful completion you receive a globally recognized Certificate of Completion from IISPPR.' },
  { q: "What's the course fee?", a: 'Pre-launch pricing is currently available. Click "Claim Now" or "Get Brochure" to see the latest details and offer.' },
];

function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <div className="brand-mark">I</div>
          <div className="brand-text">
            <b>IISPPR</b>
            <span>ACADEMIC EXCELLENCE</span>
          </div>
        </div>
        <nav className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#faculty">FACULTY</a>
          <a href="#curriculum">CURRICULUM</a>
          <a href="#admissions">ADMISSIONS</a>
        </nav>
        <div className="nav-cta">
          <button className="btn btn-primary">🔒 LOGIN</button>
          <button className="btn btn-accent">ENQUIRE</button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="container hero-inner">
        <div className="eyebrow">Excellence in Research</div>
        <h1>IISPPR Field & <span className="gold">Research</span><br/> Fellowship</h1>
        <div className="hero-cta">
          <button className="btn btn-primary">Get Course Now</button>
          <span className="tag">Shape the future with data-driven insights.</span>
        </div>
        <div style={{ marginTop: 28 }}>
          <button className="btn btn-ghost">📥 Get Brochure</button>
        </div>
      </div>
    </section>
  );
}

function PromoBar() {
  return (
    <div className="promo">
      🚀 Claim Pre-Launch Offer Now
      <button className="btn btn-primary">Claim Now</button>
    </div>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-head">
          <div className="icon-pill">🏛️</div>
          <span className="pill">2026 Academic Track</span>
          <h2 style={{ marginTop: 18 }}>About the <span className="gold">Course</span></h2>
          <p>A flagship fellowship blending public policy research, applied data analysis, and field methodology — engineered for the next generation of evidence-driven changemakers.</p>
        </div>
        <div className="grid grid-3">
          {aboutItems.map((item) => (
            <div key={item.title} className="card">
              <div className="emoji">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <div style={{ marginTop: 18 }}>
                <button className="btn btn-primary" style={{ padding: '10px 16px', fontSize: 13 }}>Enroll Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="section alt">
      <div className="container">
        <div className="section-head">
          <h2>Why Get Field Research Certification <br/>From <span className="green">IISPPR?</span></h2>
          <p>Built for impact. Designed for rigour. Recognized globally.</p>
        </div>
        <div className="grid grid-3">
          {why.map((w) => (
            <div key={w.title} className="card">
              <div className="emoji">{w.icon}</div>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Different() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="pill">Advanced Research Track • 2026</span>
          <h2 style={{ marginTop: 18 }}>What Makes This <span className="gold">Course Different?</span></h2>
          <p style={{ fontStyle: 'italic' }}>
            "In a world flooded with technical jargons and one-size-fits-all theories, most courses stay trapped in outdated models — ignoring the real need of computational techniques, data modeling, and research methods."
          </p>
          <div style={{ marginTop: 10, fontWeight: 700, color: 'var(--primary)' }}>— IISPPR Visionary Philosophy</div>
        </div>
        <div className="grid grid-2">
          {modules.map((m) => (
            <div key={m.n} className="module-card">
              <div className="num">{m.n}</div>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
              <a href="#curriculum">Explore Module →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GoldMedal() {
  return (
    <section className="section gold-section">
      <div className="container">
        <div className="section-head">
          <div className="icon-pill" style={{ background: 'rgba(247,201,72,.18)' }}>🥇</div>
          <h2>Gold Medal Recognition for <br/><span style={{ color: 'var(--accent)' }}>Outstanding Contributors</span></h2>
          <p>The authors of the Top 2 Best Papers will be awarded the prestigious Gold Medal, honoring their contribution to advancing meaningful, evidence-based public policy discussions.</p>
        </div>
        <ul className="gold-list">
          <li>Showcase your work to global policy experts</li>
          <li>Gain prestigious recognition for your innovative ideas</li>
          <li>Elevate your CV with a standout academic achievement</li>
        </ul>
        <div style={{ textAlign: 'center' }}>
          <div className="gold-tag">THINK CRITICALLY · WRITE BOLDLY · COMPETE FOR GOLD</div>
          <div style={{ marginTop: 24 }}>
            <button className="btn btn-accent">Get Course Now</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section className="section" id="admissions">
      <div className="container">
        <div className="section-head">
          <h2>Who Should <span className="gold">Enroll?</span></h2>
          <p>Limited Seats for Academic Year 2026</p>
        </div>
        <div className="grid grid-4">
          {audience.map((a) => (
            <div key={a.title} className="card">
              <div className="emoji">{a.icon}</div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faculty() {
  return (
    <section className="section alt" id="faculty">
      <div className="container">
        <div className="section-head">
          <div className="icon-pill">🎓</div>
          <h2>Faculty & <span className="green">Mentorship</span></h2>
          <p>Learn from experienced faculty and practitioners in Quantitative Research & Data Science, bringing decades of field experience from academia and international agencies.</p>
        </div>
        <div className="grid grid-3">
          {faculty.map((f) => (
            <div key={f.name} className="card faculty-card">
              <div className="avatar">{f.initial}</div>
              <h4>{f.name}</h4>
              <span>{f.role}</span>
              <span>{f.org}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button className="btn btn-primary">Get Course Now</button>
          <div style={{ marginTop: 12, color: 'var(--ink-soft)', fontSize: 14 }}>Admissions closing soon for 2026</div>
        </div>
      </div>
    </section>
  );
}

function Curriculum() {
  return (
    <section className="section" id="curriculum">
      <div className="container">
        <div className="section-head">
          <span className="pill">International Research Standards • 2026</span>
          <h2 style={{ marginTop: 18 }}>The <span className="green">Curriculum</span></h2>
          <p>A structured journey across 15 modules — from literature review fundamentals to advanced field research methodologies.</p>
        </div>
        <div className="timeline">
          {curriculum.map((s) => (
            <div key={s.n} className="step">
              <div className="step-num">STEP {s.n}</div>
              <div className="step-emoji">{s.e}</div>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button className="btn btn-accent">Request Full Syllabus</button>
        </div>
      </div>
    </section>
  );
}

function Publication() {
  return (
    <section className="section alt">
      <div className="container pub">
        <div className="pub-art">📚</div>
        <div>
          <span className="pill">Recognized Publication</span>
          <h2 style={{ marginTop: 14 }}>Publication Opportunity <br/>with <span className="green">IISPPR</span></h2>
          <p>At the International Institute of SDGs and Public Policy Research, we believe learning should lead to real-world recognition.</p>
          <p>The Top Selected Papers from this course will be published as official <b>Book Chapters</b> under IISPPR's own publication, complete with an ISBN-registered book launch.</p>
          <ul>
            <li>Your work becomes part of a globally accessible, citable book.</li>
            <li>Gain academic credibility and showcase your expertise.</li>
            <li>Strengthen your research profile with a recognized publication.</li>
            <li>Contribute to a curated volume featuring top ideas in public policy.</li>
          </ul>
          <button className="btn btn-primary">Get Course Now</button>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h2>Frequently Asked <span className="green">Questions</span></h2>
        </div>
        <div className="faq">
          {faqs.map((f, i) => (
            <div key={f.q} className={`faq-item ${open === i ? 'open' : ''}`}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                {f.q}
                <span>▼</span>
              </button>
              <div className="faq-a">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABand() {
  return (
    <section className="cta-band">
      <div className="container">
        <h2>Ready to shape the future of public policy?</h2>
        <p>Claim your seat for the 2026 cohort today.</p>
        <button className="btn btn-accent">Enroll Now</button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand" style={{ marginBottom: 16 }}>
            <div className="brand-mark">I</div>
            <div className="brand-text"><b style={{ color: '#fff' }}>IISPPR</b><span>ACADEMIC EXCELLENCE</span></div>
          </div>
          <p style={{ fontSize: 14, color: '#8b94aa', maxWidth: 320 }}>
            International Institute of SDGs and Public Policy Research — advancing rigorous, evidence-based public policy education for a global cohort of researchers.
          </p>
        </div>
        <div>
          <h5>Explore</h5>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#curriculum">Curriculum</a></li>
            <li><a href="#faculty">Faculty</a></li>
            <li><a href="#admissions">Admissions</a></li>
          </ul>
        </div>
        <div>
          <h5>Resources</h5>
          <ul>
            <li><a href="#">Brochure</a></li>
            <li><a href="#">Syllabus</a></li>
            <li><a href="#">Publications</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
        <div>
          <h5>Contact</h5>
          <ul>
            <li>hello@iisppracademy.com</li>
            <li>+91 00000 00000</li>
            <li>New Delhi, India</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} IISPPR Academy. All rights reserved.</div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <PromoBar />
      <About />
      <Why />
      <Different />
      <GoldMedal />
      <Audience />
      <Faculty />
      <Curriculum />
      <Publication />
      <FAQ />
      <CTABand />
      <Footer />
    </>
  );
}