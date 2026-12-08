import {useState} from 'react'
import {Trash2,Pencil,Plus,AlertTriangle,Check} from 'lucide-react'
import {BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,PieChart,Pie,Cell} from 'recharts'
import {useStore,ymd,CATS} from './store'
const Page=({title,sub,children})=><div className="space-y-5"><div><h1 className="text-2xl font-bold">{title}</h1>{sub&&<p className="text-sm text-stone-500">{sub}</p>}</div>{children}</div>
const Empty=({t})=><p className="text-sm text-stone-400 py-6 text-center">{t}</p>
const Err=({m})=>m?<p className="text-xs text-red-500">{m}</p>:null
const pr={High:'text-red-500',Medium:'text-amber-500',Low:'text-green-600'}
const mins=t=>{const[h,m]=t.split(':');return +h*60+ +m}
const hrs=a=>Math.max(0,(mins(a.end)-mins(a.start))/60)

export function Today(){
 const{d,add,upd,set}=useStore();const td=ymd();const[q,setQ]=useState('')
 const h=new Date().getHours(),g=h<12?'Morning':h<18?'Afternoon':'Evening'
 const done=d.tasks.filter(t=>t.done&&t.doneOn===td).length,pend=d.tasks.filter(t=>!t.done)
 const dueToday=d.tasks.filter(t=>t.due===td||t.doneOn===td),pct=dueToday.length?Math.round(dueToday.filter(t=>t.done).length/dueToday.length*100):0
 const top=[...pend].sort((a,b)=>'HighMediumLow'.indexOf(a.priority)-'HighMediumLow'.indexOf(b.priority)).slice(0,3)
 const acts=d.acts.filter(a=>a.date===td).sort((a,b)=>a.start.localeCompare(b.start))
 const submit=e=>{e.preventDefault();if(!q.trim())return;add('tasks',{title:q.trim(),desc:'',priority:'Medium',due:td,category:'Other',done:false});setQ('')}
 return <Page title={`Good ${g}, ${d.name}`} sub={new Date().toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'})}>
  <form onSubmit={submit} className="card flex gap-2"><input className="inp" placeholder="Quick add task for today…" value={q} onChange={e=>setQ(e.target.value)}/><button className="btn flex items-center gap-1"><Plus size={16}/>Add</button></form>
  <div className="grid sm:grid-cols-3 gap-4">
   <div className="card"><p className="text-sm text-stone-500">Progress</p><p className="text-3xl font-bold text-brand">{pct}%</p><div className="h-2 bg-stone-100 dark:bg-stone-800 rounded mt-2"><div className="h-2 bg-brand rounded" style={{width:pct+'%'}}/></div></div>
   <div className="card"><p className="text-sm text-stone-500">Completed today</p><p className="text-3xl font-bold">{done}</p></div>
   <div className="card"><p className="text-sm text-stone-500">Pending</p><p className="text-3xl font-bold">{pend.length}</p></div></div>
  <div className="grid md:grid-cols-2 gap-4">
   <div className="card"><h2 className="font-semibold mb-2">Top 3 priorities</h2>{top.length?top.map(t=><div key={t.id} className="flex items-center gap-2 py-1.5 text-sm"><input type="checkbox" onChange={()=>upd('tasks',t.id,{done:true,doneOn:td})}/><span className="flex-1">{t.title}</span><span className={`text-xs ${pr[t.priority]}`}>{t.priority}</span></div>):<Empty t="Nothing pending 🎉"/>}</div>
   <div className="card"><h2 className="font-semibold mb-2">Today's activities</h2>{acts.length?acts.map(a=><div key={a.id} className={`flex gap-3 py-1.5 text-sm ${a.done?'opacity-50 line-through':''}`}><span className="text-stone-500 w-24">{a.start}–{a.end}</span>{a.title}</div>):<Empty t="No activities scheduled"/>}</div></div>
  <div className="card flex items-center gap-2 text-sm">Your name: <input className="inp max-w-xs" value={d.name} onChange={e=>set({name:e.target.value})}/></div>
 </Page>}

export function Tasks(){
 const{d,add,upd,del}=useStore();const blank={title:'',desc:'',priority:'Medium',due:ymd(),category:CATS[0]}
 const[f,setF]=useState(blank),[ed,setEd]=useState(null),[q,setQ]=useState(''),[cat,setCat]=useState(''),[err,setErr]=useState('')
 const save=e=>{e.preventDefault();if(!f.title.trim())return setErr('Title is required');if(!f.due)return setErr('Due date is required');setErr('')
  ed?upd('tasks',ed,f):add('tasks',{...f,done:false});setF(blank);setEd(null)}
 const list=d.tasks.filter(t=>(!cat||t.category===cat)&&t.title.toLowerCase().includes(q.toLowerCase())).sort((a,b)=>a.due.localeCompare(b.due))
 const Row=t=><div key={t.id} className="flex items-start gap-3 py-2 border-b last:border-0 border-stone-100 dark:border-stone-800 text-sm">
  <input type="checkbox" className="mt-1" checked={t.done} onChange={()=>upd('tasks',t.id,{done:!t.done,doneOn:!t.done?ymd():null})}/>
  <div className="flex-1"><p className={t.done?'line-through opacity-50':''}>{t.title} <span className={`text-xs ${pr[t.priority]}`}>{t.priority}</span></p><p className="text-xs text-stone-500">{t.category} · due {t.due}{t.due<ymd()&&!t.done&&<span className="text-red-500"> · overdue</span>}</p>{t.desc&&<p className="text-xs text-stone-400">{t.desc}</p>}</div>
  <button onClick={()=>{setF(t);setEd(t.id)}}><Pencil size={15}/></button><button onClick={()=>del('tasks',t.id)}><Trash2 size={15}/></button></div>
 return <Page title="Tasks">
  <form onSubmit={save} className="card grid sm:grid-cols-2 gap-3">
   <input className="inp" placeholder="Title" value={f.title} onChange={e=>setF({...f,title:e.target.value})}/>
   <input className="inp" placeholder="Description" value={f.desc} onChange={e=>setF({...f,desc:e.target.value})}/>
   <select className="inp" value={f.priority} onChange={e=>setF({...f,priority:e.target.value})}>{['High','Medium','Low'].map(p=><option key={p}>{p}</option>)}</select>
   <input type="date" className="inp" value={f.due} onChange={e=>setF({...f,due:e.target.value})}/>
   <select className="inp" value={f.category} onChange={e=>setF({...f,category:e.target.value})}>{CATS.map(c=><option key={c}>{c}</option>)}</select>
   <div className="flex gap-2"><button className="btn">{ed?'Update':'Add task'}</button>{ed&&<button type="button" className="btn2" onClick={()=>{setEd(null);setF(blank)}}>Cancel</button>}</div><Err m={err}/></form>
  <div className="flex gap-2"><input className="inp" placeholder="Search…" value={q} onChange={e=>setQ(e.target.value)}/><select className="inp max-w-xs" value={cat} onChange={e=>setCat(e.target.value)}><option value="">All categories</option>{CATS.map(c=><option key={c}>{c}</option>)}</select></div>
  <div className="grid md:grid-cols-2 gap-4"><div className="card"><h2 className="font-semibold">Pending</h2>{list.filter(t=>!t.done).map(Row)}{!list.some(t=>!t.done)&&<Empty t="No pending tasks"/>}</div>
  <div className="card"><h2 className="font-semibold">Completed</h2>{list.filter(t=>t.done).map(Row)}{!list.some(t=>t.done)&&<Empty t="Nothing completed yet"/>}</div></div></Page>}

function ActForm({date,onDone}){
 const{add}=useStore();const blank={title:'',date,start:'09:00',end:'10:00',category:CATS[0]}
 const[f,setF]=useState(blank),[err,setErr]=useState('')
 const save=e=>{e.preventDefault();if(!f.title.trim())return setErr('Title is required');if(mins(f.end)<=mins(f.start))return setErr('End must be after start')
  setErr('');add('acts',{...f,date,done:false});setF(blank);onDone?.()}
 return <form onSubmit={save} className="card grid sm:grid-cols-2 gap-3">
  <input className="inp" placeholder="Activity title" value={f.title} onChange={e=>setF({...f,title:e.target.value})}/>
  <select className="inp" value={f.category} onChange={e=>setF({...f,category:e.target.value})}>{CATS.map(c=><option key={c}>{c}</option>)}</select>
  <input type="time" className="inp" value={f.start} onChange={e=>setF({...f,start:e.target.value})}/><input type="time" className="inp" value={f.end} onChange={e=>setF({...f,end:e.target.value})}/>
  <button className="btn">Add activity</button><Err m={err}/></form>}

function Timeline({date}){
 const{d,upd,del}=useStore();const list=d.acts.filter(a=>a.date===date).sort((a,b)=>a.start.localeCompare(b.start))
 const clash=a=>list.some(b=>b.id!==a.id&&mins(a.start)<mins(b.end)&&mins(b.start)<mins(a.end))
 if(!list.length)return <Empty t="No activities on this date"/>
 return <div className="card">{list.map(a=><div key={a.id} className="flex items-center gap-3 py-2 border-b last:border-0 border-stone-100 dark:border-stone-800 text-sm">
  <input type="checkbox" checked={a.done} onChange={()=>upd('acts',a.id,{done:!a.done})}/><span className="w-28 text-stone-500">{a.start}–{a.end}</span>
  <div className={`flex-1 ${a.done?'line-through opacity-50':''}`}>{a.title}<p className="text-xs text-stone-400">{a.category}</p></div>
  {clash(a)&&<span className="text-xs text-amber-500 flex items-center gap-1"><AlertTriangle size={14}/>Overlap</span>}
  <button onClick={()=>{const t=prompt('Title',a.title);if(t)upd('acts',a.id,{title:t})}}><Pencil size={15}/></button><button onClick={()=>del('acts',a.id)}><Trash2 size={15}/></button></div>)}</div>}

export function Schedule(){const[date,setDate]=useState(ymd())
 return <Page title="Daily Schedule"><input type="date" className="inp max-w-xs" value={date} onChange={e=>setDate(e.target.value)}/><ActForm date={date}/><Timeline date={date}/></Page>}

export function CalendarPage(){
 const{d}=useStore();const[m,setM]=useState(()=>{const n=new Date();return new Date(n.getFullYear(),n.getMonth(),1)});const[sel,setSel]=useState(ymd())
 const first=m.getDay(),days=new Date(m.getFullYear(),m.getMonth()+1,0).getDate()
 const cells=[...Array(first).fill(null),...Array.from({length:days},(_,i)=>ymd(new Date(m.getFullYear(),m.getMonth(),i+1)))]
 return <Page title="Calendar"><div className="card"><div className="flex justify-between items-center mb-3"><button className="btn2" onClick={()=>setM(new Date(m.getFullYear(),m.getMonth()-1,1))}>‹</button><b>{m.toLocaleDateString(undefined,{month:'long',year:'numeric'})}</b><button className="btn2" onClick={()=>setM(new Date(m.getFullYear(),m.getMonth()+1,1))}>›</button></div>
  <div className="grid grid-cols-7 gap-1 text-center text-sm">{['S','M','T','W','T','F','S'].map((x,i)=><div key={i} className="text-stone-400">{x}</div>)}
  {cells.map((c,i)=>c?<button key={i} onClick={()=>setSel(c)} className={`py-2 rounded-xl ${c===sel?'bg-brand text-white':c===ymd()?'border border-brand':'hover:bg-stone-100 dark:hover:bg-stone-800'}`}>{+c.slice(8)}{d.acts.some(a=>a.date===c)&&<span className="block w-1 h-1 mx-auto rounded-full bg-current"/>}</button>:<div key={i}/>)}</div></div>
  <h2 className="font-semibold">{sel}</h2><ActForm date={sel}/><Timeline date={sel}/></Page>}

const last=n=>Array.from({length:n},(_,i)=>ymd(new Date(Date.now()-(n-1-i)*864e5)))
export function Habits(){
 const{d,add,upd,del}=useStore();const[n,setN]=useState('');const days=last(7),td=ymd()
 return <Page title="Habits" sub="Tap a day to toggle">
  <form className="card flex gap-2" onSubmit={e=>{e.preventDefault();if(n.trim()){add('habits',{name:n.trim(),log:{}});setN('')}}}><input className="inp" placeholder="New habit…" value={n} onChange={e=>setN(e.target.value)}/><button className="btn">Add</button></form>
  <div className="card overflow-x-auto"><table className="w-full text-sm"><thead><tr><th/>{days.map(x=><th key={x} className="text-xs text-stone-400 px-1">{x.slice(5)}</th>)}<th/></tr></thead><tbody>
  {d.habits.map(h=><tr key={h.id}><td className="py-2 pr-3">{h.name}</td>{days.map(x=><td key={x} className="text-center"><button onClick={()=>upd('habits',h.id,{log:{...h.log,[x]:!h.log[x]}})} className={`w-7 h-7 rounded-lg ${h.log[x]?'bg-brand text-white':'bg-stone-100 dark:bg-stone-800'} ${x===td?'ring-1 ring-brand':''}`}>{h.log[x]&&<Check size={14} className="mx-auto"/>}</button></td>)}<td><button onClick={()=>del('habits',h.id)}><Trash2 size={15}/></button></td></tr>)}</tbody></table>{!d.habits.length&&<Empty t="No habits yet"/>}</div></Page>}

export function Notes(){
 const{d,add,upd,del}=useStore();const[f,setF]=useState({title:'',body:'',type:'Note'}),[ed,setEd]=useState(null),[q,setQ]=useState(''),[err,setErr]=useState('')
 const save=e=>{e.preventDefault();if(!f.title.trim()&&!f.body.trim())return setErr('Write something first');setErr('');ed?upd('notes',ed,f):add('notes',{...f,date:ymd()});setF({title:'',body:'',type:'Note'});setEd(null)}
 const list=d.notes.filter(n=>(n.title+n.body).toLowerCase().includes(q.toLowerCase())).reverse()
 return <Page title="Notes & Journal">
  <form onSubmit={save} className="card space-y-3"><div className="flex gap-2"><input className="inp" placeholder="Title" value={f.title} onChange={e=>setF({...f,title:e.target.value})}/><select className="inp max-w-40" value={f.type} onChange={e=>setF({...f,type:e.target.value})}>{['Note','Idea','Study','Reflection'].map(t=><option key={t}>{t}</option>)}</select></div>
  <textarea rows={4} className="inp" placeholder="Write…" value={f.body} onChange={e=>setF({...f,body:e.target.value})}/><button className="btn">{ed?'Update':'Save note'}</button><Err m={err}/></form>
  <input className="inp" placeholder="Search notes…" value={q} onChange={e=>setQ(e.target.value)}/>
  <div className="grid md:grid-cols-2 gap-4">{list.map(n=><div key={n.id} className="card"><div className="flex justify-between"><b>{n.title||'Untitled'}</b><span className="text-xs text-brand">{n.type}</span></div><p className="text-sm whitespace-pre-wrap mt-1">{n.body}</p><div className="flex justify-between mt-3 text-xs text-stone-400">{n.date}<span className="flex gap-3"><button onClick={()=>{setF(n);setEd(n.id)}}><Pencil size={14}/></button><button onClick={()=>del('notes',n.id)}><Trash2 size={14}/></button></span></div></div>)}</div>{!list.length&&<Empty t="No notes found"/>}</Page>}

export function Analytics(){
 const{d}=useStore();const days=last(7)
 const bars=days.map(x=>({day:x.slice(5),done:d.tasks.filter(t=>t.doneOn===x).length}))
 const done=d.tasks.filter(t=>t.done).length,pie=[{n:'Completed',v:done},{n:'Pending',v:d.tasks.length-done}]
 const hours=c=>d.acts.filter(a=>a.done&&a.category===c).reduce((s,a)=>s+hrs(a),0).toFixed(1)
 const cons=d.habits.length?Math.round(d.habits.reduce((s,h)=>s+days.filter(x=>h.log[x]).length,0)/(d.habits.length*7)*100):0
 return <Page title="Analytics">
  <div className="grid sm:grid-cols-3 gap-4"><div className="card"><p className="text-sm text-stone-500">Habit consistency (7d)</p><p className="text-3xl font-bold text-brand">{cons}%</p></div>
  <div className="card"><p className="text-sm text-stone-500">Study hours (done)</p><p className="text-3xl font-bold">{hours(CATS[0])}</p></div><div className="card"><p className="text-sm text-stone-500">Coding hours (done)</p><p className="text-3xl font-bold">{hours(CATS[1])}</p></div></div>
  <div className="grid md:grid-cols-2 gap-4"><div className="card h-72"><h2 className="font-semibold mb-2">Tasks completed, last 7 days</h2><ResponsiveContainer width="100%" height="85%"><BarChart data={bars}><XAxis dataKey="day" fontSize={12}/><YAxis allowDecimals={false} fontSize={12}/><Tooltip/><Bar dataKey="done" fill="#F45B22" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div>
  <div className="card h-72"><h2 className="font-semibold mb-2">Completed vs pending</h2>{d.tasks.length?<ResponsiveContainer width="100%" height="85%"><PieChart><Pie data={pie} dataKey="v" nameKey="n" innerRadius={50} outerRadius={80}><Cell fill="#F45B22"/><Cell fill="#d6d3d1"/></Pie><Tooltip/></PieChart></ResponsiveContainer>:<Empty t="Add tasks to see this chart"/>}</div></div></Page>}
