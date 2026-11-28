import { useState } from 'react';
import { Link, NavLink, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import {
  Activity, ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronRight,
  CircleHelp, ClipboardList, Clock3, ExternalLink, Filter, FolderOpen,
  HeartPulse, Home, Library, Menu, Microscope, Network, Pill, Search,
  ShieldCheck, Stethoscope, Wind, X, LockKeyhole
} from 'lucide-react';
import { cases, plannedCases } from './cases.js';

const sectionMeta = [
  { id: 'overview', label: 'Overview', icon: BookOpen },
  { id: 'pathophysiology', label: 'Pathophysiology', icon: Network },
  { id: 'diagnostics', label: 'Diagnostics', icon: Microscope },
  { id: 'medications', label: 'Medications', icon: Pill },
  { id: 'ncp', label: 'Nursing Care Plan', icon: ClipboardList }
];

function Brand() {
  return <Link to="/" className="brand"><span className="brand-mark"><Activity size={19}/></span><span><b>OREV</b><small>STUDY LIBRARY</small></span></Link>;
}

function Sidebar({ open, close }) {
  const subjects = [
    ['Cardiovascular', HeartPulse], ['Respiratory', Wind], ['Endocrine', Activity],
    ['Renal', Stethoscope], ['Gastrointestinal', FolderOpen], ['Neurological', Microscope]
  ];
  return <>
    {open && <button className="scrim" onClick={close} aria-label="Close navigation"/>}
    <aside className={'sidebar ' + (open ? 'sidebar-open' : '')}>
      <div className="sidebar-top"><Brand/><button className="icon-btn mobile-close" onClick={close} aria-label="Close menu"><X size={19}/></button></div>
      <div className="side-label">WORKSPACE</div>
      <nav className="side-nav">
        <NavLink to="/" end onClick={close}><Home size={18}/>Dashboard</NavLink>
        <NavLink to="/library" onClick={close}><Library size={18}/>Case library <span className="nav-count">13</span></NavLink>
        <NavLink to="/guide" onClick={close}><CircleHelp size={18}/>How to use</NavLink>
      </nav>
      <div className="side-label side-label-spaced">SUBJECTS</div>
      <nav className="side-nav subject-nav">
        {subjects.map(([label, Icon]) => <NavLink key={label} to={'/library?subject=' + label} onClick={close}><Icon size={17}/>{label}</NavLink>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="source-card"><div className="source-icon"><ShieldCheck size={16}/></div><b>Evidence-led review</b><p>Case content is being organized around the assigned nursing reference and OREV guidelines.</p></div>
        <div className="sidebar-foot"><span className="status-dot"/>Foundation version <span>0.1</span></div>
      </div>
    </aside>
  </>;
}

function Topbar({ onMenu, search, setSearch }) {
  return <header className="topbar">
    <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu"><Menu size={20}/></button>
    <div className="breadcrumb"><span>OREV</span><ChevronRight size={14}/><b>Study workspace</b></div>
    <label className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search cases..."/></label>
    <div className="topbar-avatar">N</div>
  </header>;
}

function CaseCard({ item }) {
  const Icon = item.id === 'mi' ? HeartPulse : Wind;
  return <Link to={'/case/' + item.id} className={'case-card accent-' + item.accent}>
    <div className="case-card-top"><div className="case-icon"><Icon size={22}/></div><span className="case-number">CASE {item.number}</span></div>
    <div className="case-card-main"><span className="eyebrow">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p></div>
    <div className="case-card-bottom"><span className="draft-pill"><i/>{item.status}</span><span className="card-arrow"><ArrowRight size={17}/></span></div>
  </Link>;
}

function EmptySearch({ query }) {
  return <div className="empty-state"><Search size={22}/><b>No matching cases</b><p>Try another case name or subject.</p></div>;
}

function Dashboard({ search }) {
  const filtered = cases.filter(c => (c.title + ' ' + c.category + ' ' + c.subtitle).toLowerCase().includes(search.toLowerCase()));
  return <div className="page">
    <div className="welcome-row"><div><div className="eyebrow eyebrow-spaced">YOUR OREV WORKSPACE</div><h1>Study with <span>understanding.</span></h1><p className="page-intro">A structured library for breaking down complex medical-surgical cases, one pathway at a time.</p></div><div className="welcome-chip"><i/>Building your library</div></div>
    <section className="stats-grid">
      <div className="stat-card"><div className="stat-icon violet"><Library size={18}/></div><div><strong>13</strong><span>OREV cases</span></div><small>Full case list</small></div>
      <div className="stat-card"><div className="stat-icon coral"><BookOpen size={18}/></div><div><strong>02</strong><span>Cases started</span></div><small>MI and COPD</small></div>
      <div className="stat-card"><div className="stat-icon mint"><Clock3 size={18}/></div><div><strong>11</strong><span>To be added</span></div><small>Coming as we finalize</small></div>
    </section>
    <section className="section-block"><div className="section-heading"><div><div className="eyebrow">CONTINUE LEARNING</div><h2>Available case studies</h2><p>Open a case to review its organized learning sections.</p></div><Link to="/library" className="text-link">View all cases <ArrowRight size={16}/></Link></div>
      {filtered.length ? <div className="case-grid">{filtered.map(item => <CaseCard key={item.id} item={item}/>)}</div> : <EmptySearch query={search}/>}
    </section>
    <section className="lower-grid">
      <div className="panel info-panel"><div className="panel-icon"><Network size={18}/></div><div><div className="eyebrow">COMING NEXT</div><h3>Interactive pathophysiology</h3><p>Finalized FigJam maps will be rebuilt as navigable diagrams, with each mechanism linked to its explanation.</p><span className="mini-status">Planned for the next development stage</span></div></div>
      <div className="panel info-panel"><div className="panel-icon warm"><BookOpen size={18}/></div><div><div className="eyebrow">PRIMARY REFERENCE</div><h3>Brunner &amp; Suddarth</h3><p>Pathophysiology content is being developed from the assigned Medical-Surgical Nursing e-book and OREV guidelines.</p><span className="mini-status">15th edition</span></div></div>
    </section>
    <Footer left="OREV Study Library" right="Built for focused nursing review"/>
  </div>;
}

function LibraryPage({ search }) {
  const [params, setParams] = useSearchParams();
  const subject = params.get('subject') || 'All subjects';
  const all = [...cases, ...plannedCases.map(item => ({ ...item, id: null, status: 'Not added yet' }))];
  const visible = all.filter(item => (item.title + ' ' + item.category).toLowerCase().includes(search.toLowerCase()) && (subject === 'All subjects' || item.category.includes(subject)));
  return <div className="page">
    <div className="page-heading-row"><div><div className="eyebrow">OREV CASE CATALOG</div><h1>Case library</h1><p className="page-intro">All 13 assigned cases in one organized place.</p></div><div className="catalog-count"><strong>02</strong> available <b>/ 13</b></div></div>
    <div className="filter-row"><div className="filter-label"><Filter size={16}/>Filter by subject</div><select value={subject} onChange={e => setParams(e.target.value === 'All subjects' ? {} : { subject: e.target.value })}><option>All subjects</option><option>Cardiovascular</option><option>Respiratory</option><option>Endocrine</option><option>Renal</option><option>Gastrointestinal</option><option>Neurological</option></select></div>
    <div className="library-list">{visible.map(item => item.id ? <CaseCard key={item.id} item={item}/> : <div className="planned-card" key={item.number}><div className="planned-num">{item.number}</div><div className="planned-copy"><b>{item.title}</b><span>{item.category}</span></div><span className="not-added">Not added yet</span><LockKeyhole size={16}/></div>)}</div>
    {!visible.length && <EmptySearch query={search}/>}
    <Footer left="13 assigned cases" right="11 awaiting content development"/>
  </div>;
}

function CasePage() {
  const { id } = useParams();
  const item = cases.find(c => c.id === id);
  const [tab, setTab] = useState('overview');
  if (!item) return <div className="page not-found"><h1>Case not found</h1><Link to="/library" className="text-link">Return to case library <ArrowRight size={15}/></Link></div>;
  const Icon = item.id === 'mi' ? HeartPulse : Wind;
  const current = sectionMeta.find(s => s.id === tab);
  const PanelIcon = current.icon;
  const titles = { overview: 'Case learning overview', pathophysiology: 'Pathophysiology map', diagnostics: 'Diagnostic review', medications: 'Medication & medical management', ncp: 'Nursing care plan workspace' };
  return <div className="page case-page">
    <Link to="/library" className="back-link"><ArrowLeft size={15}/>Back to case library</Link>
    <div className={'case-hero accent-' + item.accent}><div className="case-hero-content"><div className="case-hero-meta">CASE {item.number}<i/>{item.category}</div><h1>{item.title}</h1><p>{item.subtitle}</p><div className="case-hero-status"><span className="draft-pill"><i/>{item.status}</span><span>{item.chapter}</span></div></div><div className="case-hero-art"><Icon size={70}/><span>OREV / {item.number}</span></div></div>
    <div className="case-tabs" role="tablist">{sectionMeta.map(({ id: key, label, icon: TabIcon }) => <button key={key} className={tab === key ? 'active' : ''} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}><TabIcon size={16}/>{label}</button>)}</div>
    <div className="case-content-grid"><main className="case-content panel"><div className="content-kicker"><PanelIcon size={16}/>{current.label}</div><h2>{titles[tab]}</h2><p className="content-lead">{item.sections[tab]}</p>
      {tab === 'pathophysiology' && <div className="diagram-placeholder"><div className="diagram-preview-icon"><Network size={26}/></div><b>Pathophysiology diagram workspace</b><p>The static FigJam master map is being finalized. The interactive website diagram will be developed from the approved nodes and connections in a later step.</p><a className="primary-button" href={item.figmaUrl} target="_blank" rel="noreferrer">Open source FigJam map <ExternalLink size={15}/></a></div>}
      {tab === 'diagnostics' && <div className="content-note"><Microscope size={18}/><span>Diagnostic findings and interpretation will be added from the case materials. No patient results are assumed.</span></div>}
      {tab === 'medications' && <div className="content-note"><Pill size={18}/><span>Medication classes, examples, therapeutic targets, contraindications, and nursing monitoring will be organized here during content development.</span></div>}
      {tab === 'ncp' && <div className="ncp-placeholder"><div className="ncp-top"><ClipboardList size={20}/>NCP TEMPLATE WORKSPACE</div><div className="ncp-columns">{['Assessment','Nursing Diagnosis','Scientific Explanation','Planning','Intervention','Rationale','Evaluation'].map((label, i) => <span key={label}><b>0{i + 1}</b>{label}</span>)}</div><p>We will populate this using the supplied NCP format and the actual patient's assessment data. No patient details will be invented.</p></div>}
      {tab === 'overview' && <div className="overview-details"><div><span>REFERENCE</span><b>{item.chapter}</b></div><div><span>PATHOPHYSIOLOGY</span><b>FigJam master map in review</b></div><div><span>WEBSITE STATUS</span><b>Foundation / content pending</b></div></div>}
    </main><aside className="case-side panel"><div className="side-panel-title">IN THIS CASE</div>{sectionMeta.map(({ id: key, label, icon: SideIcon }) => <button key={key} onClick={() => setTab(key)} className={'side-section-link ' + (tab === key ? 'selected' : '')}><SideIcon size={16}/><span>{label}</span><ChevronRight size={15}/></button>)}<div className="side-reference"><div className="eyebrow">SOURCE MAP</div><p>Open the current FigJam master diagram to inspect its full layout.</p><a href={item.figmaUrl} target="_blank" rel="noreferrer">Open in Figma <ExternalLink size={14}/></a></div></aside></div>
    <Footer left={'OREV Case ' + item.number} right="Study content is being finalized"/>
  </div>;
}

function GuidePage() {
  const descriptions = [
    'Start with the clinical context and identify the focus of the case.',
    'Trace the disease process and connect mechanisms to their clinical effects.',
    'Review the purpose and meaning of important tests and findings.',
    'Understand the treatment targets and why each medication is used.',
    'Apply the supplied NCP structure using case-specific assessment data.'
  ];
  return <div className="page guide-page"><div className="eyebrow">ABOUT THIS LIBRARY</div><h1>How to use the reviewer</h1><p className="page-intro">A consistent structure for reviewing each OREV case.</p><div className="guide-grid">{sectionMeta.map(({ id, label, icon: Icon }, i) => <div className="guide-card" key={id}><span>0{i + 1}</span><Icon size={21}/><h3>{label}</h3><p>{descriptions[i]}</p></div>)}</div><div className="public-note"><ShieldCheck size={20}/><div><b>Public educational resource</b><p>This reviewer is intended for student learning. It is not a substitute for clinical judgment, institutional protocols, or instructor guidance. Do not submit identifiable patient information.</p></div></div></div>;
}

function Footer({ left, right }) {
  return <footer className="page-footer"><span>{left}</span><span>{right}</span></footer>;
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  return <div className="app-shell"><Sidebar open={mobileOpen} close={() => setMobileOpen(false)}/><div className="main-shell"><Topbar onMenu={() => setMobileOpen(true)} search={search} setSearch={setSearch}/><Routes><Route path="/" element={<Dashboard search={search}/>}/><Route path="/library" element={<LibraryPage search={search}/>}/><Route path="/case/:id" element={<CasePage/>}/><Route path="/guide" element={<GuidePage/>}/><Route path="*" element={<div className="page not-found"><h1>Page not found</h1><Link to="/">Go to dashboard</Link></div>}/></Routes><nav className="mobile-bottom-nav"><NavLink to="/" end><Home size={18}/><span>Home</span></NavLink><NavLink to="/library"><Library size={18}/><span>Cases</span></NavLink><NavLink to="/guide"><CircleHelp size={18}/><span>Guide</span></NavLink></nav></div></div>;
}
