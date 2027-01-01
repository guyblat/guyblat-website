(() => {
  'use strict';
  const root = document.documentElement;
  const nodes = [...document.querySelectorAll('[data-i]')];
  const alts = [...document.querySelectorAll('[data-alt]')];
  const labels = [...document.querySelectorAll('[data-label]')];
  const localizedAssets = [...document.querySelectorAll('[data-en-href], [data-en-src]')].map(el => {
    const attr = el.hasAttribute('data-en-href') ? 'href' : 'src';
    return {el, attr, he: el.getAttribute(attr), en: el.getAttribute('data-en-' + attr)};
  });
  const he = {};
  nodes.forEach(el => { he[el.dataset.i] = el.textContent; });
  alts.forEach(el => { he[el.dataset.alt] = el.getAttribute('alt'); });
  labels.forEach(el => { he[el.dataset.label] = el.getAttribute('aria-label'); });
  const en = {
    skip:'Skip to content',
    name:'Guy Blat',
    navLabel:'Main navigation',
    menuLabel:'Open navigation',
    aboutNav:'My journey',
    researchNav:'Research',
    consultingNav:'Consulting',
    contactNav:'Contact',
    role:'GUY BLAT · CHANGE ARCHITECT | DATA & AI',
    hero1:'Exploring the future of',
    hero2:'organizations, together.',
    heroDesc:'I work with leaders and teams to explore how people, technology and AI agents can create value together and translate emerging insights into meaningful organizational change.',
    heroCta:'Let’s start a conversation',
    heroSecondary:'Explore my research',
    heroAlt:'Illustrative scene of two people in conversation overlooking an olive grove',
    heroCaption:'A space for listening, reflection and creating together.',
    introTag:'Where I begin',
    introHeading:'Meaningful change starts with a good question.',
    introP1:'I believe the greatest opportunity of the AI era is not simply to do existing work faster, but to rethink how we work, collaborate and create value.',
    introP2:'I do not arrive with ready-made answers. I bring practical experience, curiosity and an ability to navigate complexity, so we can discover together what makes sense for your organization and what is worth trying.',
    portraitAlt:'Portrait of Guy Blat',
    aboutTag:'Experience',
    aboutHeading:'At the intersection of technology, organizations and people.',
    aboutP1:'For more than two decades, I have worked at the intersection of technology, data and organizational change, across financial and industrial enterprises, technology companies and ventures.',
    aboutP2:'In recent years I have led data platform modernization, BI transformation and enterprise AI initiatives, seeing first-hand how technology meets human and organizational realities.',
    aboutP3:'Alongside my professional work, I participate in voluntary research communities exploring new ways to organize, learn and collaborate. The connection between these worlds shapes my approach as a Change Architect.',
    exp1Head:'Data transformation',
    exp1Desc:'Platform modernization, architecture, business intelligence and business semantics.',
    exp2Head:'Enterprise AI',
    exp2Desc:'Leading AI capabilities, experimentation, governance and opportunity prioritization.',
    exp3Head:'Designing change',
    exp3Desc:'Connecting strategic direction, everyday work and human accountability.',
    researchTag:'Exploration',
    researchHeading:'The Agentic Enterprise',
    researchSub:'What might an organization look like when people and agents don’t just work side by side, but truly collaborate?',
    researchP:'I am exploring an architecture that combines hierarchical direction and accountability with a network of collaboration spaces, shared knowledge and context, and bottom-up initiative. Its compass is value, meaning and freedom.',
    researchCaveat:'This is a vision for organizational design and an invitation to explore together. It is not a validated methodology or a promise of outcomes.',
    cover1Alt:'Cover of The Agentic Enterprise paper',
    cover2Alt:'Cover of the research appendix',
    pub1Meta:'Vision paper · December 2026 · English',
    pub1Title:'The Agentic Enterprise: A Guided Imagination',
    pub1Desc:'A journey into an organization that connects hierarchy and network, humans and agents, business value and human development.',
    pub1Link:'Read the paper (PDF)',
    pub2Meta:'Research appendix · December 2026 · English',
    pub2Title:'The Evidence Behind the Vision',
    pub2Desc:'What experience and existing research have taught me, what remains hypothetical, and how these ideas might be tested in a real organization.',
    pub2Link:'Read the appendix (PDF)',
    consultingTag:'Collaboration',
    consultingHeading:'How might we work together?',
    consultingIntro:'I offer independent, focused and practical advisory work, shaped around your organization’s challenge, readiness and resources.',
    offer1Label:'Understand',
    offer1Title:'Agentic Enterprise Readiness Assessment',
    offer1Desc:'Map what prevents AI investments from creating value, identify an opportunity and choose a measurable first step.',
    offer2Label:'Experiment',
    offer2Title:'Human-Agent Collaboration Pilot',
    offer2Desc:'Design an experiment in a single collaboration space, with clear roles and permissions, human accountability and agreed success measures.',
    offer3Label:'Advance',
    offer3Title:'Fractional Change Architect',
    offer3Desc:'A focused, ongoing partner in thinking, designing and leading change across leadership, teams and technology.',
    offer4Label:'Connect',
    offer4Title:'Data & AI Transformation Advisory',
    offer4Desc:'Connect data foundations, architecture, AI strategy and business needs, working with the systems and constraints already in place.',
    approachTag:'How I work',
    approachText:'Start by listening. Define what we want to learn together. Test a simple alternative and a focused experiment. Expand only when the evidence justifies it.',
    contactTag:'Let’s meet',
    contactHeading:'What are you exploring?',
    contactDesc:'If you are facing a complex question in the AI era, or curious about how your organization might evolve, I would love to listen, think and explore with you.',
    contactEmail:'Send me an email',
    contactLinkedin:'Connect on LinkedIn',
    footerCopy:'© 2027 Guy Blat'
  };
  const langBtns = [...document.querySelectorAll('[data-lang]')];
  const menu = document.getElementById('menu');
  const toggle = document.querySelector('.menu-toggle');
  function setLanguage(lang) {
    const d = lang === 'en' ? en : he;
    root.lang = lang;
    root.dir = lang === 'en' ? 'ltr' : 'rtl';
    localizedAssets.forEach(({el, attr, he, en}) => el.setAttribute(attr, lang === 'en' ? en : he));
    nodes.forEach(el => {el.textContent = d[el.dataset.i] ?? he[el.dataset.i];});
    alts.forEach(el => {el.setAttribute('alt', d[el.dataset.alt] ?? he[el.dataset.alt]);});
    labels.forEach(el => {el.setAttribute('aria-label', d[el.dataset.label] ?? he[el.dataset.label]);});
    langBtns.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
    document.title = lang === 'en' ? 'Guy Blat | Change Architect | Data & AI' : 'גיא בלט | Guy Blat | Change Architect';
    document.querySelector('meta[name="description"]').content = lang === 'en' ? en.heroDesc : he.heroDesc;
    try { localStorage.setItem('guyblat-language', lang); } catch (_) {}
  }
  function closeMenu() {
    menu.classList.remove('open'); toggle.setAttribute('aria-expanded','false');
  }
  toggle.addEventListener('click', () => {
    const opened = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
  });
  menu.addEventListener('click', e => { if(e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
  langBtns.forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));
  let lang = 'he';
  const query = new URLSearchParams(location.search).get('lang');
  try { lang = query === 'en' || query === 'he' ? query : localStorage.getItem('guyblat-language') || 'he'; } catch (_) { if(query === 'en') lang='en'; }
  setLanguage(lang === 'en' ? 'en' : 'he');
})();
