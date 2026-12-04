import React, { useMemo, useState } from 'react';
import {
  LayoutDashboard, CalendarDays, BookOpen, Sparkles, Layers3, BarChart3,
  Settings, Search, Bell, Plus, ArrowUpRight, Check, Clock3, Flame,
  Target, MoreHorizontal, ChevronLeft, ChevronRight, X, Send, Menu,
  GraduationCap, CircleHelp, FileText, Brain, Zap, CalendarCheck
} from 'lucide-react';

const initialTasks = [
  { id: 1, title: 'Review calculus — limits & continuity', subject: 'Mathematics', time: '9:00 AM', duration: '45 min', done: true, color: 'violet' },
  { id: 2, title: 'Read chapter 4: data structures', subject: 'Computer Science', time: '11:30 AM', duration: '60 min', done: false, color: 'blue' },
  { id: 3, title: 'Practice organic chemistry reactions', subject: 'Chemistry', time: '2:00 PM', duration: '40 min', done: false, color: 'peach' },
  { id: 4, title: 'Revise electromagnetic induction', subject: 'Physics', time: '4:30 PM', duration: '50 min', done: false, color: 'green' },
];

const subjects = [
  { name: 'Mathematics', detail: '12 topics · 8 completed', progress: 68, color: 'violet', icon: '∑' },
  { name: 'Computer Science', detail: '16 topics · 10 completed', progress: 54, color: 'blue', icon: '⌘' },
  { name: 'Chemistry', detail: '10 topics · 4 completed', progress: 42, color: 'peach', icon: '⚗' },
];

const nav = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'My planner', icon: CalendarDays },
  { label: 'My subjects', icon: BookOpen },
  { label: 'AI assistant', icon: Sparkles },
  { label: 'Flashcards', icon: Layers3 },
  { label: 'Analytics', icon: BarChart3 },
];

function App() {
  const [active, setActive] = useState('Overview');
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem('oria-tasks')) || initialTasks; }
    catch { return initialTasks; }
  });
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Mathematics');
  const [newTime, setNewTime] = useState('5:00 PM');
  const [query, setQuery] = useState('');
  const [chat, setChat] = useState([{ from: 'ai', text: 'Hey! I’m Oria, your study companion. Tell me what you’re working on and we’ll make a plan together.' }]);
  const [message, setMessage] = useState('');
  const [mobileNav, setMobileNav] = useState(false);

  const completed = tasks.filter(t => t.done).length;
  const progress = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  const filteredTasks = useMemo(() => tasks.filter(t => `${t.title} ${t.subject}`.toLowerCase().includes(query.toLowerCase())), [tasks, query]);

  const saveTasks = (next) => {
    setTasks(next);
    localStorage.setItem('oria-tasks', JSON.stringify(next));
  };
  const toggleTask = (id) => saveTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const addTask = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    saveTasks([...tasks, { id: Date.now(), title: newTitle.trim(), subject: newSubject, time: newTime, duration: '45 min', done: false, color: 'violet' }]);
    setNewTitle(''); setShowAdd(false);
  };
  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    const userText = message.trim();
    setChat(prev => [...prev, { from: 'user', text: userText }, { from: 'ai', text: `A good way to approach “${userText}” is to break it into a focused 25-minute session, take a short break, then test yourself without looking at your notes. Want me to turn that into a study checklist?` }]);
    setMessage('');
  };

  const pageTitle = active === 'Overview' ? 'Your study space' : active;
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'mobile-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Sparkles size={19} strokeWidth={2.4}/></div>
          <span>oria<span className="brand-dot">.</span></span>
          <button className="mobile-close icon-btn" onClick={() => setMobileNav(false)}><X size={18}/></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list">
          {nav.map(({label, icon: Icon}) => (
            <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => {setActive(label); setMobileNav(false);}}>
              <Icon size={18}/><span>{label}</span>{label === 'AI assistant' && <span className="nav-new">NEW</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Zap size={17}/></div>
            <strong>Make every study hour count.</strong>
            <p>Your learning journey, a little smarter every day.</p>
            <button onClick={() => setActive('AI assistant')}>Explore AI tools <ArrowUpRight size={14}/></button>
          </div>
          <button className="nav-item settings-link" onClick={() => setActive('Settings')}><Settings size={18}/>Settings</button>
          <div className="profile">
            <div className="avatar">A</div>
            <div className="profile-copy"><strong>Alex Morgan</strong><span>Free plan</span></div>
            <MoreHorizontal size={19} className="muted"/>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-btn" onClick={() => setMobileNav(true)}><Menu size={20}/></button>
          <div className="crumb">Workspace <span>/</span> <strong>{active}</strong></div>
          <div className="top-actions">
            <label className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tasks..." /></label>
            <button className="icon-btn notification"><Bell size={18}/><i/></button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        {active === 'Overview' && <section className="content">
          <div className="welcome-row">
            <div><div className="eyebrow"><span className="live-dot"/> TUESDAY, DECEMBER 1, 2026</div><h1>Good afternoon, Alex <span className="wave">✦</span></h1><p className="subtitle">Small steps today make big things happen tomorrow.</p></div>
            <button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={17}/> Add a task</button>
          </div>

          <div className="hero-card">
            <div className="hero-copy">
              <div className="hero-tag"><Sparkles size={14}/> YOUR DAILY FOCUS</div>
              <h2>A little progress<br/>goes a long way.</h2>
              <p>You’ve got this. Keep showing up for your goals, one session at a time.</p>
              <button className="hero-btn" onClick={() => setActive('My planner')}>View my schedule <ArrowUpRight size={15}/></button>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
              <div className="sun-shape"><Sparkles size={42}/></div>
              <div className="floating-note note-one"><Check size={13}/> One thing at a time</div>
              <div className="floating-note note-two"><span className="tiny-purple"/> Stay curious</div>
              <div className="plant"><span/><span/><span/><i/></div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card"><div className="stat-top"><span>Tasks completed</span><span className="stat-icon lavender"><CalendarCheck size={17}/></span></div><div className="stat-value">{completed}<small> / {tasks.length}</small></div><div className="stat-foot"><span className="positive">↑ {progress}%</span> of today’s tasks</div></div>
            <div className="stat-card"><div className="stat-top"><span>Study time</span><span className="stat-icon peach-bg"><Clock3 size={17}/></span></div><div className="stat-value">2.5<small> hrs</small></div><div className="stat-foot">You’re building momentum</div></div>
            <div className="stat-card"><div className="stat-top"><span>Current streak</span><span className="stat-icon yellow"><Flame size={17}/></span></div><div className="stat-value">7<small> days</small></div><div className="stat-foot"><span className="positive">↑ 2 days</span> from last week</div></div>
            <div className="stat-card"><div className="stat-top"><span>Weekly goal</span><span className="stat-icon mint"><Target size={17}/></span></div><div className="stat-value">8.5<small> / 12 hrs</small></div><div className="mini-progress"><span style={{width:'71%'}}/></div></div>
          </div>

          <div className="section-grid">
            <div className="panel tasks-panel">
              <div className="panel-heading"><div><h3>Today’s tasks</h3><p>Stay on top of your learning goals.</p></div><button className="text-btn" onClick={() => setActive('My planner')}>View all <ArrowUpRight size={14}/></button></div>
              <div className="task-progress"><div className="progress-track"><span style={{width:`${progress}%`}}/></div><span>{completed} of {tasks.length} completed</span></div>
              <div className="task-list">
                {filteredTasks.map(task => <div className={`task-row ${task.done ? 'task-done' : ''}`} key={task.id}>
                  <button className={`check-circle ${task.done ? 'checked' : ''}`} onClick={() => toggleTask(task.id)} aria-label="Toggle task">{task.done && <Check size={13}/>}</button>
                  <div className={`subject-dot ${task.color}`}/>
                  <div className="task-info"><strong>{task.title}</strong><span>{task.subject}</span></div>
                  <div className="task-time"><span>{task.time}</span><small>{task.duration}</small></div>
                </div>)}
                {filteredTasks.length === 0 && <div className="empty-state">No matching tasks. Try another search.</div>}
              </div>
              <button className="add-task-line" onClick={() => setShowAdd(true)}><Plus size={16}/> Add another task</button>
            </div>

            <div className="panel subjects-panel">
              <div className="panel-heading"><div><h3>Your subjects</h3><p>Keep your learning on track.</p></div><button className="round-more"><MoreHorizontal size={18}/></button></div>
              <div className="subject-list">
                {subjects.map(s => <div className="subject-card" key={s.name}><div className={`subject-symbol ${s.color}`}>{s.icon}</div><div className="subject-main"><div className="subject-title"><strong>{s.name}</strong><span>{s.progress}%</span></div><div className="progress-track"><span className={s.color} style={{width:`${s.progress}%`}}/></div><small>{s.detail}</small></div></div>)}
              </div>
              <button className="add-subject" onClick={() => setActive('My subjects')}><Plus size={15}/> Explore all subjects</button>
            </div>
          </div>

          <div className="bottom-grid">
            <div className="panel week-panel">
              <div className="panel-heading"><div><h3>This week</h3><p>Your study activity at a glance.</p></div><button className="text-btn" onClick={() => setActive('Analytics')}>Analytics <ArrowUpRight size={14}/></button></div>
              <div className="week-chart">
                {[['M',35],['T',68],['W',48],['T',82],['F',56],['S',25],['S',12]].map(([d,h],i)=><div className="bar-col" key={i}><div className="bar-bg"><span className={i===1?'today-bar':''} style={{height:`${h}%`}}/></div><small className={i===1?'today-label':''}>{d}</small></div>)}
              </div>
              <div className="chart-caption"><span><i className="legend-dot"/> Study hours</span><strong>8.5 hrs <small>this week</small></strong></div>
            </div>
            <div className="ai-tip">
              <div className="tip-icon"><Sparkles size={19}/></div><div className="tip-label">A LITTLE TIP FROM ORIA</div>
              <h3>Try the 25-minute<br/>focus method.</h3><p>Short, focused sessions with small breaks can make studying feel more manageable.</p>
              <button onClick={() => setActive('AI assistant')}>Chat with your AI <ArrowUpRight size={14}/></button>
              <div className="tip-decoration">✳</div>
            </div>
          </div>
        </section>}

        {active === 'My planner' && <section className="content">
          <div className="welcome-row"><div><div className="eyebrow">YOUR ROUTINE</div><h1>My planner</h1><p className="subtitle">A clear plan for a calmer, more focused week.</p></div><button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={17}/> Add a task</button></div>
          <div className="panel planner-panel"><div className="panel-heading"><div><h3>Tuesday, December 1</h3><p>Your schedule for today</p></div><div className="date-controls"><button className="round-more"><ChevronLeft size={17}/></button><button className="round-more"><ChevronRight size={17}/></button></div></div>
            <div className="schedule-list">{tasks.map(t=><div className="schedule-row" key={t.id}><span className="schedule-time">{t.time}</span><div className={`schedule-event ${t.color}`}><div><strong>{t.title}</strong><span>{t.subject} · {t.duration}</span></div><button className={`check-circle ${t.done?'checked':''}`} onClick={()=>toggleTask(t.id)}>{t.done&&<Check size={13}/>}</button></div></div>)}</div>
          </div>
        </section>}

        {active === 'My subjects' && <section className="content"><div className="welcome-row"><div><div className="eyebrow">YOUR LEARNING LIBRARY</div><h1>My subjects</h1><p className="subtitle">Everything you’re learning, all in one place.</p></div><button className="primary-btn"><Plus size={17}/> Add subject</button></div><div className="subject-grid">{subjects.map(s=><div className="panel subject-large" key={s.name}><div className={`subject-symbol ${s.color}`}>{s.icon}</div><h3>{s.name}</h3><p>{s.detail}</p><div className="progress-track"><span className={s.color} style={{width:`${s.progress}%`}}/></div><strong>{s.progress}% complete</strong></div>)}</div></section>}

        {active === 'AI assistant' && <section className="content"><div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> YOUR STUDY COMPANION</div><h1>Meet your AI assistant</h1><p className="subtitle">Think through tough topics and make a plan that works for you.</p></div></div><div className="chat-layout"><div className="panel chat-panel"><div className="chat-head"><div className="ai-avatar"><Sparkles size={19}/></div><div><strong>Oria AI</strong><span><i/> Here to help you learn</span></div></div><div className="chat-messages">{chat.map((m,i)=><div className={`message ${m.from}`} key={i}>{m.from==='ai'&&<div className="message-avatar"><Sparkles size={13}/></div>}<p>{m.text}</p></div>)}</div><form className="chat-input" onSubmit={sendMessage}><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Ask me anything about your studies..."/><button type="submit"><Send size={17}/></button></form></div><div className="panel prompt-panel"><h3>Try asking</h3>{['Help me plan my study week','Explain a difficult topic simply','Create a revision checklist','Give me a quick practice quiz'].map((p,i)=><button key={i} onClick={()=>setMessage(p)}><span>{['▦','✳','☷','◇'][i]}</span>{p}<ArrowUpRight size={14}/></button>)}</div></div><p className="disclaimer">Demo assistant: connect an AI API to enable real AI-generated answers.</p></section>}

        {active === 'Flashcards' && <section className="content"><div className="welcome-row"><div><div className="eyebrow">ACTIVE RECALL</div><h1>Flashcards</h1><p className="subtitle">Learn a little, remember a lot.</p></div><button className="primary-btn"><Plus size={17}/> Create deck</button></div><div className="tool-grid"><div className="panel tool-card"><div className="tool-icon lavender"><Layers3/></div><h3>Make learning stick.</h3><p>Create flashcard decks for the topics you’re studying and practise at your own pace.</p><button className="primary-btn" onClick={()=>alert('Flashcard deck creation is coming next!')}>Create your first deck <ArrowUpRight size={15}/></button></div><div className="panel tool-card"><div className="tool-icon mint"><Brain/></div><h3>Active recall works.</h3><p>Try recalling an answer before revealing it. It’s a simple way to strengthen what you know.</p></div></div></section>}

        {active === 'Analytics' && <section className="content"><div className="welcome-row"><div><div className="eyebrow">YOUR PROGRESS</div><h1>Analytics</h1><p className="subtitle">Celebrate your consistency and see where your time goes.</p></div></div><div className="stats-grid"><div className="stat-card"><div className="stat-top">Tasks completed</div><div className="stat-value">{completed}</div><div className="stat-foot">Across your current task list</div></div><div className="stat-card"><div className="stat-top">Weekly study time</div><div className="stat-value">8.5<small> hrs</small></div><div className="stat-foot">Goal: 12 hours</div></div><div className="stat-card"><div className="stat-top">Current streak</div><div className="stat-value">7<small> days</small></div><div className="stat-foot">Keep the habit going</div></div></div><div className="panel analytics-note"><BarChart3 size={22}/><div><h3>Your progress is personal.</h3><p>Keep using your planner and your activity will build into a useful picture of your study habits.</p></div></div></section>}

        {active === 'Settings' && <section className="content"><div className="welcome-row"><div><div className="eyebrow">MAKE IT YOURS</div><h1>Settings</h1><p className="subtitle">A few details to make your study space feel like yours.</p></div></div><div className="panel settings-panel"><div className="setting-row"><div><strong>Profile</strong><p>Alex Morgan · Free plan</p></div><button className="text-btn">Edit profile</button></div><div className="setting-row"><div><strong>Task data</strong><p>Your tasks are saved in this browser.</p></div><button className="text-btn" onClick={()=>{if(confirm('Clear all saved tasks?')) saveTasks([])}}>Clear tasks</button></div></div></section>}
      </main>

      {showAdd && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowAdd(false)}}><form className="modal" onSubmit={addTask}><div className="modal-head"><div><span className="eyebrow">MAKE A LITTLE PROGRESS</span><h2>Add a task</h2></div><button type="button" className="icon-btn" onClick={()=>setShowAdd(false)}><X size={19}/></button></div><label>What do you need to work on?<input autoFocus value={newTitle} onChange={e=>setNewTitle(e.target.value)} placeholder="e.g. Revise chapter 3" required/></label><div className="form-two"><label>Subject<select value={newSubject} onChange={e=>setNewSubject(e.target.value)}><option>Mathematics</option><option>Computer Science</option><option>Chemistry</option><option>Physics</option><option>Other</option></select></label><label>Start time<input value={newTime} onChange={e=>setNewTime(e.target.value)} placeholder="5:00 PM"/></label></div><div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setShowAdd(false)}>Cancel</button><button type="submit" className="primary-btn"><Plus size={16}/> Add task</button></div></form></div>}
    </div>
  );
}

export default App;
