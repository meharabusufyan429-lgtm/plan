import {useState,useEffect} from 'react'
import {NavLink,Routes,Route} from 'react-router-dom'
import {LayoutDashboard,CalendarClock,CheckSquare,Calendar,Repeat,NotebookPen,BarChart3,Moon,Sun} from 'lucide-react'
import {Today,Schedule,Tasks,CalendarPage,Habits,Notes,Analytics} from './pages'
const nav=[['/',LayoutDashboard,'Today'],['/schedule',CalendarClock,'Schedule'],['/tasks',CheckSquare,'Tasks'],['/calendar',Calendar,'Calendar'],['/habits',Repeat,'Habits'],['/notes',NotebookPen,'Notes'],['/analytics',BarChart3,'Analytics']]
export default function App(){
 const [dark,setDark]=useState(()=>localStorage.getItem('dark')==='1')
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark);localStorage.setItem('dark',dark?'1':'0')},[dark])
 return <div className="min-h-screen md:flex">
  <aside className="md:w-56 md:h-screen md:sticky top-0 bg-white dark:bg-stone-900 border-b md:border-r border-stone-200 dark:border-stone-800 p-3 md:p-5 flex md:flex-col gap-1 overflow-x-auto">
   <div className="hidden md:block font-bold text-lg mb-6 text-brand">● Planner</div>
   {nav.map(([to,I,l])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>`flex items-center gap-2 px-3 py-2 rounded-xl text-sm whitespace-nowrap ${isActive?'bg-brand text-white':'hover:bg-stone-100 dark:hover:bg-stone-800'}`}><I size={16}/>{l}</NavLink>)}
   <button onClick={()=>setDark(!dark)} className="btn2 md:mt-auto flex items-center gap-2">{dark?<Sun size={16}/>:<Moon size={16}/>}<span className="hidden md:inline">{dark?'Light':'Dark'}</span></button>
  </aside>
  <main className="flex-1 p-4 md:p-8 max-w-6xl"><Routes>
   <Route path="/" element={<Today/>}/><Route path="/schedule" element={<Schedule/>}/><Route path="/tasks" element={<Tasks/>}/>
   <Route path="/calendar" element={<CalendarPage/>}/><Route path="/habits" element={<Habits/>}/><Route path="/notes" element={<Notes/>}/><Route path="/analytics" element={<Analytics/>}/>
  </Routes></main></div>}
