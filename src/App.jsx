import { useEffect, useMemo, useState } from 'react';
import './App.css';

const seed = [
  { id: 't1', title: 'Refresh onboarding flow', description: 'Review the first week experience and simplify the welcome checklist.', assignee: 'Ankith', category: 'Product', due: '2026-12-08', status: 'In progress', priority: 'High' },
  { id: 't2', title: 'Prepare monthly report', description: 'Collect team updates and share the November summary.', assignee: 'Aarav', category: 'Operations', due: '2026-12-09', status: 'To do', priority: 'Medium' },
  { id: 't3', title: 'Review landing page', description: 'Check responsive behavior and finalize the small-screen layout.', assignee: 'Ishita', category: 'Design', due: '2026-12-10', status: 'In progress', priority: 'Medium' },
  { id: 't4', title: 'Update component library', description: 'Document reusable buttons, inputs, and status badges.', assignee: 'Rohan', category: 'Engineering', due: '2026-12-05', status: 'Done', priority: 'Low' },
  { id: 't5', title: 'Customer feedback notes', description: 'Group interview notes into themes for the next planning session.', assignee: 'Vivaan', category: 'Research', due: '2026-12-12', status: 'To do', priority: 'Low' },
  { id: 't6', title: 'Fix dashboard spacing', description: 'Align the summary cards and improve hierarchy on tablet.', assignee: 'Ankith', category: 'Engineering', due: '2026-12-06', status: 'Done', priority: 'High' },
];
const people = ['Ankith', 'Aarav', 'Ishita', 'Rohan', 'Vivaan'];
const statuses = ['To do', 'In progress', 'Done'];
const storageKey = 'orbit-team-board-v1';
const readTasks = () => { try { const saved = JSON.parse(localStorage.getItem(storageKey)); return Array.isArray(saved) ? saved : seed; } catch { return seed; } };
const initials = name => name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();
const formatDate = value => new Date(value + 'T00:00:00').toLocaleDateString('en', { month: 'short', day: 'numeric' });

function Icon({ name, size = 18 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const shapes = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
    check: <><path d="m5 12 4 4L19 6"/><circle cx="12" cy="12" r="9"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    close: <><path d="m18 6-12 12M6 6l12 12"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></>,
  };
  return <svg {...common}>{shapes[name]}</svg>;
}

function App() {
  const [tasks, setTasks] = useState(readTasks);
  const [section, setSection] = useState('Overview');
  const [filter, setFilter] = useState('All tasks');
  const [query, setQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState({ title: '', description: '', assignee: people[0], category: 'Product', due: '', priority: 'Medium' });
  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify(tasks)); }, [tasks]);

  const counts = useMemo(() => ({
    total: tasks.length,
    progress: tasks.filter(task => task.status === 'In progress').length,
    done: tasks.filter(task => task.status === 'Done').length,
    todo: tasks.filter(task => task.status === 'To do').length,
  }), [tasks]);
  const visibleTasks = useMemo(() => tasks.filter(task => {
    const matchFilter = filter === 'All tasks' || task.status === filter;
    const matchQuery = (task.title + task.assignee + task.category).toLowerCase().includes(query.toLowerCase());
    return matchFilter && matchQuery;
  }), [tasks, filter, query]);
  const changeStatus = (id, status) => setTasks(current => current.map(task => task.id === id ? { ...task, status } : task));
  const createTask = event => {
    event.preventDefault();
    const task = { ...form, id: crypto.randomUUID(), status: 'To do' };
    setTasks(current => [task, ...current]);
    setForm({ title: '', description: '', assignee: people[0], category: 'Product', due: '', priority: 'Medium' });
    setShowForm(false);
    setSection('Tasks');
    setFilter('All tasks');
    setNotice('Task added to the team board');
    window.setTimeout(() => setNotice(''), 2800);
  };
  const openTasks = status => { setSection('Tasks'); setFilter(status); };

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#overview" onClick={() => setSection('Overview')}><span className="brand-mark">o</span><span>orbit<span className="brand-light">/team</span></span></a>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Workspace navigation">
        {[['Overview', 'grid'], ['Tasks', 'check'], ['Team', 'users']].map(([label, icon]) =>
          <button key={label} className={section === label ? 'nav-item active' : 'nav-item'} onClick={() => setSection(label)}><Icon name={icon}/><span>{label}</span>{label === 'Tasks' && <span className="nav-count">{counts.total}</span>}</button>)}
      </nav>
      <div className="sidebar-bottom"><div className="workspace-card"><span className="workspace-icon">N</span><div><strong>Northstar Studio</strong><small>Free workspace</small></div><span className="chevrons">⌃⌄</span></div><div className="profile"><div className="avatar avatar-lime">AY</div><div><strong>Ankith Y S</strong><small>Workspace owner</small></div><button className="icon-button" aria-label="Notifications"><Icon name="bell" size={17}/></button></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumbs">Workspace <span>/</span> <strong>{section}</strong></div><div className="top-actions"><span className="date-label"><Icon name="calendar" size={15}/> Dec 2026</span><button className="avatar avatar-lime avatar-small" aria-label="Account">AY</button></div></header>
      <div className="content">
        {section === 'Overview' && <><div className="welcome-row"><div><p className="overline">TUESDAY, DECEMBER 1, 2026</p><h1>Your team, in <em>sync.</em></h1><p className="subhead">A clear view of the work moving your team forward.</p></div><button className="primary-button" onClick={() => setShowForm(true)}><Icon name="plus"/> New task</button></div>
          <section className="stat-grid" aria-label="Team task summary">{[['All tasks', counts.total, 'Across the workspace', 'total'], ['In progress', counts.progress, 'Moving forward now', 'progress'], ['Completed', counts.done, 'Shipped by the team', 'done'], ['To do', counts.todo, 'Ready to get started', 'todo']].map(([title, value, hint, key]) => <button key={key} className={'stat-card stat-'+key} onClick={() => openTasks(title === 'All tasks' ? 'All tasks' : title === 'In progress' ? 'In progress' : title === 'Completed' ? 'Done' : 'To do')}><span className="stat-title">{title}<Icon name="arrow" size={15}/></span><strong>{value}</strong><small>{hint}</small><span className="stat-spark" aria-hidden="true">{key === 'total' ? '↗' : key === 'progress' ? '◌' : key === 'done' ? '✓' : '✳'}</span></button>)}</section>
          <div className="section-grid"><section className="panel task-panel"><div className="panel-heading"><div><p className="overline">THE WORKBOARD</p><h2>Recent tasks</h2></div><button className="subtle-button" onClick={() => openTasks('All tasks')}>View all <Icon name="arrow" size={15}/></button></div><TaskRows tasks={tasks.slice(0, 4)} changeStatus={changeStatus}/></section>
          <section className="panel progress-panel"><div className="panel-heading"><div><p className="overline">TEAM MOMENTUM</p><h2>Weekly progress</h2></div><span className="week-pill">THIS WEEK</span></div><div className="progress-number"><strong>{counts.total ? Math.round(counts.done / counts.total * 100) : 0}%</strong><span>completed</span></div><div className="progress-track"><span style={{ width: counts.total ? counts.done / counts.total * 100 + '%' : '0%' }}/></div><div className="progress-key"><span><i className="dot dot-done"/> Done <b>{counts.done}</b></span><span><i className="dot dot-work"/> In progress <b>{counts.progress}</b></span><span><i className="dot dot-todo"/> To do <b>{counts.todo}</b></span></div><div className="progress-footer"><span className="avatar-stack">{people.slice(0,4).map((p,i)=><i key={p} className={'avatar avatar-'+i}>{initials(p)}</i>)}</span><span>5 teammates collaborating</span></div></section></div>
          <div className="bottom-grid"><section className="panel focus-panel"><div className="panel-heading"><div><p className="overline">UP NEXT</p><h2>Coming up</h2></div><span className="calendar-icon"><Icon name="calendar"/></span></div>{tasks.filter(t=>t.status!=='Done').sort((a,b)=>a.due.localeCompare(b.due)).slice(0,3).map(t=><div className="upcoming-row" key={t.id}><span className="upcoming-date">{t.due ? formatDate(t.due) : 'No date'}</span><span className="upcoming-title">{t.title}</span><span className="avatar avatar-2 avatar-tiny">{initials(t.assignee)}</span></div>)}</section><section className="quote-panel"><span className="quote-mark">“</span><p>Good work moves forward when everyone knows what matters.</p><span className="quote-caption">A LITTLE TEAM CLARITY GOES A LONG WAY</span><span className="quote-orb"/></section></div>
        </>}
        {section === 'Tasks' && <><div className="welcome-row"><div><p className="overline">WORKBOARD</p><h1>Make progress <em>visible.</em></h1><p className="subhead">Every task has an owner, a next step, and a place to land.</p></div><button className="primary-button" onClick={() => setShowForm(true)}><Icon name="plus"/> New task</button></div><section className="panel board-panel"><div className="board-toolbar"><div className="filter-tabs">{['All tasks', ...statuses].map(item=><button className={filter===item?'filter-tab selected':'filter-tab'} key={item} onClick={()=>setFilter(item)}>{item}<span>{item==='All tasks'?tasks.length:tasks.filter(t=>t.status===item).length}</span></button>)}</div><label className="search-box"><Icon name="search" size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find a task..." aria-label="Search tasks"/></label></div><TaskRows tasks={visibleTasks} changeStatus={changeStatus}/></section></>}
        {section === 'Team' && <><div className="welcome-row"><div><p className="overline">PEOPLE & CONTRIBUTIONS</p><h1>Small team, <em>big energy.</em></h1><p className="subhead">See what each teammate is carrying this week.</p></div></div><section className="team-grid">{people.map((person,index)=>{const assigned=tasks.filter(t=>t.assignee===person);return <article className="panel person-card" key={person}><div className={'avatar avatar-'+index}>{initials(person)}</div><h2>{person}</h2><p>{index===0?'Workspace owner':'Team member'}</p><div className="person-stats"><span><strong>{assigned.length}</strong> tasks</span><span><strong>{assigned.filter(t=>t.status==='Done').length}</strong> done</span></div><button className="subtle-button" onClick={()=>{setSection('Tasks');setQuery(person)}}>View their tasks <Icon name="arrow" size={15}/></button></article>})}</section></>}
      </div>
    </main>
    {showForm && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowForm(false)}}><section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="form-title"><div className="modal-heading"><div><p className="overline">ADD TO THE WORKBOARD</p><h2 id="form-title">Create a task</h2></div><button className="icon-button" onClick={()=>setShowForm(false)} aria-label="Close"><Icon name="close"/></button></div><form onSubmit={createTask}><label>Task name<input required maxLength="90" autoFocus value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="What needs to get done?"/></label><label>Description<textarea value={form.description} maxLength="240" onChange={e=>setForm({...form,description:e.target.value})} placeholder="Add a little context"/></label><div className="form-row"><label>Owner<select value={form.assignee} onChange={e=>setForm({...form,assignee:e.target.value})}>{people.map(p=><option key={p}>{p}</option>)}</select></label><label>Due date<input type="date" value={form.due} onChange={e=>setForm({...form,due:e.target.value})}/></label></div><div className="form-row"><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{['Product','Design','Engineering','Operations','Research'].map(c=><option key={c}>{c}</option>)}</select></label><label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>{['Low','Medium','High'].map(p=><option key={p}>{p}</option>)}</select></label></div><div className="modal-actions"><button type="button" className="subtle-button" onClick={()=>setShowForm(false)}>Cancel</button><button type="submit" className="primary-button">Create task <Icon name="arrow" size={16}/></button></div></form></section></div>}
    {notice && <div className="toast" role="status">{notice}</div>}
    <footer className="app-footer">ORBIT TEAM <span>·</span> INTERACTIVE EMPLOYEE MANAGEMENT DEMO <span>·</span> DATA SAVED IN THIS BROWSER</footer>
  </div>;
}

function TaskRows({ tasks, changeStatus }) {
  if (!tasks.length) return <div className="empty-state"><span>✳</span><h3>Nothing here yet</h3><p>Try another filter or add a task to get moving.</p></div>;
  return <div className="task-list"><div className="task-list-head"><span>TASK</span><span>OWNER</span><span>DUE DATE</span><span>STATUS</span><span>UPDATE</span></div>{tasks.map(task=><article className="task-row" key={task.id}><div className="task-name"><span className={'task-icon category-'+task.category.toLowerCase()}>{task.category==='Design'?'✳':task.category==='Engineering'?'⌘':task.category==='Research'?'⌕':'◈'}</span><div><strong>{task.title}</strong><small>{task.category} · {task.priority} priority</small></div></div><span className="task-owner"><i className={'avatar avatar-'+Math.max(0,people.indexOf(task.assignee))}>{initials(task.assignee)}</i>{task.assignee}</span><span className="task-due">{task.due?formatDate(task.due):'—'}</span><span className={'status status-'+task.status.toLowerCase().replace(' ','-')}>{task.status}</span><select className="status-select" aria-label={'Update '+task.title+' status'} value={task.status} onChange={e=>changeStatus(task.id,e.target.value)}>{statuses.map(s=><option key={s}>{s}</option>)}</select></article>)}</div>;
}
export default App;