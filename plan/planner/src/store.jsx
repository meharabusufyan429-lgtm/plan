// Data layer. Phase 2: replace localStorage with Supabase calls inside add/upd/del.
import {createContext,useContext,useEffect,useState} from 'react'
const C=createContext(),KEY='planner-v1'
export const uid=()=>Math.random().toString(36).slice(2,10)
export const ymd=(d=new Date())=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)
export const CATS=['University / Study','Programming / Coding','Personal Projects','Gym / Fitness','Personal Work','Break / Rest','Other']
const init={name:'there',tasks:[],acts:[],notes:[],habits:['Study for 2 hours','Practice JavaScript','Practice React','Exercise / Gym','Read books','Sleep on time','Drink enough water'].map(n=>({id:uid(),name:n,log:{}}))}
export function Provider({children}){
 const [d,setD]=useState(()=>{try{return {...init,...JSON.parse(localStorage.getItem(KEY))}}catch{return init}})
 useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(d))},[d])
 const api={d,
  add:(k,o)=>setD(s=>({...s,[k]:[...s[k],{id:uid(),...o}]})),
  upd:(k,id,p)=>setD(s=>({...s,[k]:s[k].map(x=>x.id===id?{...x,...p}:x)})),
  del:(k,id)=>setD(s=>({...s,[k]:s[k].filter(x=>x.id!==id)})),
  set:p=>setD(s=>({...s,...p}))}
 return <C.Provider value={api}>{children}</C.Provider>}
export const useStore=()=>useContext(C)
