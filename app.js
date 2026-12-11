const SKILLS=["C","Python","Java","Web Design","DSA","Video Editing","Public Speaking","Guitar"];
const PEOPLE=[
 {n:"Aarav",teach:"C",want:"Python",time:"Evenings"},
 {n:"Priya",teach:"Python",want:"C",time:"Evenings"},
 {n:"Rahul",teach:"Web Design",want:"DSA",time:"Weekends"},
 {n:"Sneha",teach:"DSA",want:"Web Design",time:"Weekends"},
 {n:"Kiran",teach:"Guitar",want:"Python",time:"Evenings"}];
const DEMO={name:"Demo Student",teach:"Python",want:"C",time:"Evenings",credits:5,sent:[],chats:{},sessions:[],blocked:[]};
let u=null;
try{u=JSON.parse(localStorage.getItem("skillswap"))}catch(e){}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const save=()=>{try{localStorage.setItem("skillswap",JSON.stringify(u))}catch(e){}};
const opts=(a,s)=>a.map(x=>`<option ${x===s?"selected":""}>${x}</option>`).join("");
const score=p=>(p.teach===u.want?50:0)+(p.want===u.teach?35:0)+(p.time===u.time?15:0);

function go(v,who){
 $("nav").innerHTML=(u?[["matches","Matches"],["chat","Chats"],["sessions","Sessions"],["profile","Profile"],["logout","Log out"]]:[["home","Home"],["login","Log in"],["signup","Sign up"]])
  .map(([k,t])=>`<button class="alt" onclick="go('${k}')">${t}</button>`).join("");
 const a=$("app");
 if(v==="logout"){u=null;try{localStorage.removeItem("skillswap")}catch(e){}return go("home")}
 if(v==="home")a.innerHTML=`<h1>Learn One, Teach One, Grow Together.</h1>
  <p class="mute">Your skills are someone's opportunity. Free, student to student.</p>
  <button onclick="go('signup')">Get started</button> <button class="alt" onclick="demo()">Try a demo account</button>
  <div class="grid">${[["Two-way matching","Find students who teach what you want and want what you teach."],["Connect and chat","Send requests, chat and share resources."],["Schedule sessions","Book online or in-person sessions."],["Skill credits","Earn by teaching, spend to learn."],["Safe community","Ratings, reports and blocking."],["Skill gap ideas","Suggestions that fit your goals."]].map(f=>`<div class="card"><h3>${f[0]}</h3>${f[1]}</div>`).join("")}</div>`;
 if(v==="signup"||v==="profile"){const d=u||{};a.innerHTML=`<form class="card form" onsubmit="join(event)"><h3>${u?"Your profile":"Create your account"}</h3>
  <input id="name" placeholder="Name" required value="${esc(d.name||"")}">
  <label>I can teach<select id="teach">${opts(SKILLS,d.teach)}</select></label>
  <label>I want to learn<select id="want">${opts(SKILLS,d.want||"Python")}</select></label>
  <label>Available<select id="time">${opts(["Evenings","Weekends"],d.time)}</select></label>
  <button>${u?"Save":"Sign up"}</button>${u?`<p>Skill credits: <b>${u.credits}</b></p><p class="mute">Next skill to try: ${SKILLS.find(s=>s!==u.teach&&s!==u.want)}</p>`:""}</form>`}
 if(v==="login")a.innerHTML=`<div class="card form"><h3>Log in</h3><p class="mute">This prototype keeps one account in this browser.</p><button onclick="demo()">Use demo account</button></div>`;
 if(v==="matches"){const l=PEOPLE.filter(p=>!u.blocked.includes(p.n)&&score(p)>=35).sort((x,y)=>score(y)-score(x));
  a.innerHTML=`<h2>Hi ${esc(u.name)}, your matches</h2><div class="grid">${l.map(p=>`<div class="card"><span class="score">${score(p)}%</span><h3>${p.n}</h3><p>Teaches ${p.teach}<br>Wants ${p.want}<br>${p.time}</p>
  ${u.sent.includes(p.n)?`<button onclick="go('chat','${p.n}')">Chat</button> <button class="alt" onclick="book('${p.n}')">Book</button>`:`<button onclick="request('${p.n}')">Send request</button>`} <button class="alt" onclick="block('${p.n}')">Block</button></div>`).join("")||"<p>No matches yet. Try another skill in Profile.</p>"}</div>`}
 if(v==="chat"){const w=who||u.sent[0];
  a.innerHTML=w?`<nav>${u.sent.map(n=>`<button class="alt" onclick="go('chat','${n}')">${n}</button>`).join("")}</nav>
  <div class="card"><h3>${w}</h3>${(u.chats[w]||[]).map(m=>`<div class="msg">${esc(m)}</div>`).join("")}<form onsubmit="send(event,'${w}')"><input id="text" placeholder="Message or resource link" required><button>Send</button></form></div>`:"<p>Send a request from Matches to start chatting.</p>"}
 if(v==="sessions")a.innerHTML=`<h2>Sessions</h2>${u.sessions.map((s,i)=>`<div class="card"><h3>${s.n}</h3>${esc(s.when.replace("T"," "))}, ${s.mode}<br>${s.done?`Completed. Rating: ${s.done}/5`:`<button onclick="done(${i},'teach')">I taught (+1)</button> <button class="alt" onclick="done(${i},'learn')">I learned (−1)</button>`}</div>`).join("")||"<p>Book a session from Matches.</p>"}`;
}
function demo(){u=structuredClone(DEMO);save();go("matches")}
function join(e){e.preventDefault();u={...DEMO,credits:5,sent:[],chats:{},sessions:[],blocked:[],...u,name:$("name").value,teach:$("teach").value,want:$("want").value,time:$("time").value};save();go("matches")}
function request(n){u.sent.push(n);u.chats[n]=[`${n}: Hi! Happy to swap skills.`];save();go("matches")}
function block(n){u.blocked.push(n);u.sent=u.sent.filter(x=>x!==n);save();go("matches")}
function send(e,n){e.preventDefault();u.chats[n].push("You: "+$("text").value);save();go("chat",n)}
function book(n){go("sessions");$("app").innerHTML=`<form class="card form" onsubmit="confirmBook(event,'${n}')"><h3>Session with ${n}</h3><input type="datetime-local" id="when" required><select id="mode"><option>Online</option><option>In person</option></select><button>Book session</button></form>`}
function confirmBook(e,n){e.preventDefault();u.sessions.push({n,when:$("when").value,mode:$("mode").value});save();go("sessions")}
function done(i,r){if(r==="learn"&&u.credits<1)return;u.credits+=r==="teach"?1:-1;
 $("app").innerHTML=`<div class="card form"><h3>Rate this session</h3>${[1,2,3,4,5].map(x=>`<button onclick="rate(${i},${x})">${x}</button>`).join(" ")}</div>`}
function rate(i,x){u.sessions[i].done=x;save();go("sessions")}
go(u?"matches":"home");
