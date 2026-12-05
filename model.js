export const VERSION=1;
export const FORMATS={Reel:['Hook','Script','Caption','Shotlist'],Carousel:['Hook','Slide copy','Caption'],Static:['Graphic copy','Caption'],Story:['Story copy','CTA']};
export const STAGES=['Draft','Waiting for approval','Feedback given','Approved','Posted'];
export const CHANNELS=['Instagram','TikTok','Facebook','LinkedIn','Other'];
export const THEMES=['#536b5c','#6463ac','#c27650','#b45070','#476d9e','#9b783b'];
export const id=()=>globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2);
export const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
export function empty(){return {version:VERSION,brands:[],posts:[],metrics:[]}}
export function weekStart(date=today()){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()-((d.getDay()+6)%7));return localISO(d)}
function localISO(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function shiftDay(date,offset){const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+offset);return localISO(d)}
export function visiblePosts(state,brand='all'){return state.posts.filter(p=>state.brands.some(b=>b.id===p.brand&&!b.archived)&&(brand==='all'||p.brand===brand)).sort((a,b)=>a.date.localeCompare(b.date))}
export function report(metrics){const total={reach:0,impressions:0,engagements:0,followers:0};for(const m of metrics){for(const k of Object.keys(total))total[k]+=Number(m[k])||0}return {...total,rate:total.reach?total.engagements/total.reach*100:null}}
export function canTransition(from,to){if(from===to)return true;return ({'Draft':['Waiting for approval'],'Waiting for approval':['Draft','Feedback given','Approved'],'Feedback given':['Draft','Waiting for approval'],'Approved':['Waiting for approval','Posted'],'Posted':[]}[from]??[]).includes(to)}
export function csvEscape(value){let s=String(value??'');if(/^[\t\r\n ]*[=+\-@]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}
export function postsCSV(state,brand='all'){return ['Brand,Title,Format,Channel,Date,Status,Copy,Feedback',...visiblePosts(state,brand).map(p=>[state.brands.find(b=>b.id===p.brand)?.name,p.title,p.format,p.channel,p.date,p.status,Object.entries(p.copy??{}).map(([k,v])=>k+': '+v).join('\n'),p.feedback].map(csvEscape).join(','))].join('\r\n')}
const isString=v=>typeof v==='string';
const validDate=v=>isString(v)&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(new Date(v+'T12:00:00').getTime());
const unique=items=>new Set(items.map(x=>x?.id)).size===items.length;
export function validate(input){
 if(!input||input.version!==VERSION||!Array.isArray(input.brands)||!Array.isArray(input.posts)||!Array.isArray(input.metrics))throw Error('This is not a supported Studio Desk Lite backup.');
 if(![input.brands,input.posts,input.metrics].every(unique))throw Error('Duplicate record IDs.');
 if(input.brands.some(b=>!b||!isString(b.id)||!b.id||!isString(b.name)||!b.name.trim()||typeof b.archived!=='boolean'||!THEMES.includes(b.color)))throw Error('Invalid brand records.');
 const ids=new Set(input.brands.map(b=>b.id));
 if(input.posts.some(p=>!p||!isString(p.id)||!ids.has(p.brand)||!isString(p.title)||!Object.hasOwn(FORMATS,p.format)||!CHANNELS.includes(p.channel)||!validDate(p.date)||!STAGES.includes(p.status)||!p.copy||typeof p.copy!=='object'||Array.isArray(p.copy)||!Object.values(p.copy).every(isString)||!isString(p.feedback??'')))throw Error('Invalid content records.');
 if(input.metrics.some(m=>!m||!isString(m.id)||!ids.has(m.brand)||!CHANNELS.includes(m.channel)||!validDate(m.date)||!['reach','impressions','engagements','followers'].every(k=>typeof m[k]==='number'&&Number.isFinite(m[k])&&(k==='followers'||m[k]>=0))))throw Error('Invalid metric records.');
 return {version:VERSION,brands:input.brands.map(b=>({id:b.id,name:b.name,color:b.color,archived:b.archived})),posts:input.posts.map(p=>({id:p.id,brand:p.brand,title:p.title,format:p.format,channel:p.channel,date:p.date,status:p.status,copy:Object.fromEntries(FORMATS[p.format].map(k=>[k,String(Object.hasOwn(p.copy,k)?p.copy[k]:'')])),feedback:p.feedback??''})),metrics:input.metrics.map(m=>({id:m.id,brand:m.brand,channel:m.channel,date:m.date,reach:m.reach,impressions:m.impressions,engagements:m.engagements,followers:m.followers}))};
}
export function demo(){
 const b={id:id(),name:'Demo • Bloom Studio',color:THEMES[0],archived:false};
 const c={id:id(),name:'Demo • Common Ground',color:THEMES[2],archived:false};
 const w=weekStart();
 const create=(brand,title,format,day,status,copy)=>({id:id(),brand:brand.id,title,format,channel:'Instagram',date:shiftDay(w,day),status,copy,feedback:''});
 return {version:VERSION,brands:[b,c],posts:[create(b,'Three moments worth slowing down for','Carousel',0,'Draft',{'Hook':'Slow down with us','Slide copy':'1. A quiet morning\n2. A walk outside\n3. A conversation without your phone','Caption':'Small moments matter.'}),create(b,'Behind the scenes','Reel',2,'Waiting for approval',{'Hook':'A little look behind the scenes','Script':'Show setup, process and final detail','Caption':'Made with care.','Shotlist':'Wide, close-up, reveal'}),create(c,'Meet the community','Static',3,'Approved',{'Graphic copy':'Good things grow together','Caption':'Meet our community.'}),create(c,'Weekend question','Story',5,'Draft',{'Story copy':'What are you looking forward to?','CTA':'Question sticker'})],metrics:[{id:id(),brand:b.id,channel:'Instagram',date:shiftDay(w,0),reach:1200,impressions:1600,engagements:85,followers:12},{id:id(),brand:c.id,channel:'Instagram',date:shiftDay(w,1),reach:900,impressions:1150,engagements:61,followers:7}]};
}
