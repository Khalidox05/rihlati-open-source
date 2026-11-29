export const initial = () => ({tasks: [], theme: 'system'});
export function dayKey(d = new Date()) {return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');}
export function addTask(state, title, id) { title=title.trim().slice(0,100); if(!title || state.tasks.some(t=>t.id===id)) return state; return {...state,tasks:[...state.tasks,{id,title,days:{}}]}; }
export function toggle(state,id,day){return {...state,tasks:state.tasks.map(t=>t.id===id?{...t,days:{...t.days,[day]:!t.days[day]}}:t)};}
export function remove(state,id){return {...state,tasks:state.tasks.filter(t=>t.id!==id)};}
export function summary(state,day){return {total:state.tasks.length,done:state.tasks.filter(t=>t.days[day]).length};}
export function parse(raw){try{const s=JSON.parse(raw);if(!s || !Array.isArray(s.tasks))return initial();return {theme:['system','light','dark'].includes(s.theme)?s.theme:'system',tasks:s.tasks.filter(t=>t && typeof t.id==='string' && typeof t.title==='string' && t.days && typeof t.days==='object' && !Array.isArray(t.days)).map(t=>({id:t.id,title:t.title.slice(0,100),days:t.days}))};}catch{return initial();}}
