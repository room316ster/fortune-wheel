/* Pure functions, used by UI and tests. */
(function(root){
'use strict';
const mod=(n,m)=>((n%m)+m)%m;
const normalize=s=>String(s).trim().replace(/[๐-๙]/g,c=>String('๐๑๒๓๔๕๖๗๘๙'.indexOf(c)));
function yearBE(s){const n=normalize(s);if(!/^\d{4}$/.test(n)||+n<2300||+n>2800)throw Error('year');return +n;}
function dateParts(be,m,d){be=yearBE(be);m=+m;d=+d;if(!Number.isInteger(m)||!Number.isInteger(d)||m<1||m>12||d<1||d>31)throw Error('date');const dt=new Date(Date.UTC(be-543,m-1,d));if(dt.getUTCFullYear()!==be-543||dt.getUTCMonth()!==m-1||dt.getUTCDate()!==d)throw Error('date');return {y:be,m,d,dt};}
function daysInMonth(y,m){return new Date(Date.UTC(y-543,m,0)).getUTCDate();}
function addMonths(p,n){const total=p.y*12+p.m-1+n;const y=Math.floor(total/12),m=mod(total,12)+1;return dateParts(y,m,Math.min(p.d,daysInMonth(y,m)));}
function exactAge(b,t){if(t.dt<b.dt)throw Error('age');let total=(t.y-b.y)*12+t.m-b.m;let anchor=addMonths(b,total);if(anchor.dt>t.dt){total--;anchor=addMonths(b,total);}return {years:Math.floor(total/12),months:total%12,days:Math.round((t.dt-anchor.dt)/86400000)};}
function todayBkk(now=new Date()){const ps=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);const get=k=>+ps.find(p=>p.type===k).value;return dateParts(get('year')+543,get('month'),get('day'));}
function position(g,age){if(!['male','female'].includes(g)||!Number.isInteger(age)||age<1||age>130)throw Error('age');return mod((g==='male'?1:-1)*(age-1),12);}
function calculate(input){const birth=yearBE(input.birth),target=yearBE(input.target);let age=target-birth,detail=null,b=null,t=null;if(input.exact){b=dateParts(birth,input.bm,input.bd);t=dateParts(target,input.tm,input.td);detail=exactAge(b,t);age=detail.years;}return {age,detail,b,t,index:position(input.gender,age),birth,target,gender:input.gender,wedTime:input.wedTime||'day',input:{...input,birth,target}};}
function timeline(input){const a=yearBE(input.target);return Array.from({length:25},(_,i)=>{const year=a+i-12;try{const td=input.exact?Math.min(+input.td,daysInMonth(year,+input.tm)):input.td;const r=calculate({...input,target:year,td});return {year,index:r.index,age:r.age};}catch(_){return {year,index:null,age:null};}})}
function zodiac(be){const ce=yearBE(be)-543;return {animal:mod(ce-4,12),element:Math.floor(mod(ce-4,10)/2)};}
function weekday(b,night){let d=b.dt.getUTCDay();return d===3&&night==='night'?7:d;}
function symbolicNumbers(index,weekday){const a=(index+1)%10,b=weekday==null?(index+3)%10:(weekday+1)%10;return Array.from(new Set([String(a),String(b),String(a)+String(b)]));}
function endpoint(s){try{const u=new URL(s);return u.origin==='https://script.google.com'&&/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(u.pathname)&&!u.search&&!u.hash?u.href:null;}catch(_){return null;}}
function safeURL(s){try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<=180?u.href:null;}catch(_){return null;}}
root.FortuneCore={mod,normalize,yearBE,dateParts,daysInMonth,exactAge,todayBkk,position,calculate,timeline,zodiac,weekday,symbolicNumbers,endpoint,safeURL};
})(typeof window!=='undefined'?window:globalThis);
