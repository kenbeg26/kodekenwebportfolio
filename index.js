/* ===== EDIT YOUR CONTENT HERE ===== */
const PROJECTS=[
 {title:"Paluwagan Management App",desc:"Digitizes the Paluwagan savings group. Members sign up and spin a roulette that assigns each payout month. Includes real-time group chat and an admin dashboard.",tags:["MERN","Socket.io"],live:"https://paluwagan-app.vercel.app/",code:"https://github.com/kenbeg26/paluwagan-app/tree/master"},
 {title:"E-Commerce Platform",desc:"Online store with product filtering, sorting, real-time search, cart, secure checkout and an admin dashboard with analytics and user management.",tags:["MERN","Admin dashboard"],live:"https://hk-e-commerce-client.vercel.app/",code:"https://github.com/kenbeg26/HK-E-commerce-client"},
 {title:"StackFlowover",desc:"Blog app where users publish posts and comment, and admins can add, edit and delete posts and comments.",tags:["MERN","Admin dashboard"],live:"https://blogapp-client-taupe.vercel.app/",code:"https://github.com/kenbeg26"},
 {title:"Movie Catalog",desc:"Movie review platform with an admin dashboard to add, edit and delete movies for users to review.",tags:["MERN","Admin dashboard"],live:"https://movie-app-client-snowy.vercel.app/",code:"https://github.com/kenbeg26"},
 {title:"Fitness Tracker",desc:"Workout tracker to add, edit and delete workouts, with a React frontend on Vercel and an API on Render.",tags:["MERN"],live:"https://fitness-app-client-xi-liart.vercel.app/",code:"https://github.com/kenbeg26"},
 {title:"Personal Portfolio (v1)",desc:"Responsive, mobile-first portfolio built with Bootstrap, an image lightbox gallery and custom CSS animations.",tags:["HTML/CSS"],live:"https://kenbeg26.github.io/webportfolio/",code:"https://github.com/kenbeg26"}
];
const TOOLS={
 "Frontend":["HTML5","CSS3","JavaScript","React","Bootstrap","Responsive design"],
 "Backend":["Node.js","Express.js","REST API","Socket.io"],
 "Database":["MongoDB"],
 "Cloud (coursework)":["AWS EC2","S3","Lambda","API Gateway","DynamoDB","SNS / SQS / SES"],
 "Workflow":["Git & GitHub","Postman","Vercel","Render","Trello","AI-assisted development"],
 "Concepts":["OOP in JavaScript","SDLC","Wireframing"]
};
const ROLES=["full-stack web apps.","MERN stack projects.","clean, responsive interfaces.","real-time features."];
/* Contact form: paste a free Formspree URL here (https://formspree.io) to receive messages in your inbox.
   Leave empty to open the visitor's email app instead. */
const FORM_ENDPOINT="";
const MY_EMAIL="kenbegornia2@gmail.com";
/* =================================== */

const $=s=>document.querySelector(s);
$("#year").textContent=new Date().getFullYear();

/* theme */
const root=document.documentElement;
const saved=(()=>{try{return localStorage.getItem("theme")}catch(e){return null}})();
root.dataset.theme=saved||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
$("#theme").onclick=()=>{const t=root.dataset.theme==="dark"?"light":"dark";root.dataset.theme=t;try{localStorage.setItem("theme",t)}catch(e){}};

/* mobile menu */
const links=$("#links"),burger=$("#burger");
burger.onclick=()=>{const o=links.classList.toggle("open");burger.setAttribute("aria-expanded",o)};
links.addEventListener("click",e=>{if(e.target.tagName==="A"){links.classList.remove("open");burger.setAttribute("aria-expanded",false)}});

/* typing tagline */
(()=>{const el=$("#typed");let i=0,j=0,del=false;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){el.textContent=ROLES[0];return}
 (function tick(){const w=ROLES[i];el.textContent=w.slice(0,j);
  if(!del&&j<w.length){j++;setTimeout(tick,70)}
  else if(!del){del=true;setTimeout(tick,1400)}
  else if(j>0){j--;setTimeout(tick,35)}
  else{del=false;i=(i+1)%ROLES.length;setTimeout(tick,300)}})();})();

/* projects + filter */
const tags=["All",...new Set(PROJECTS.flatMap(p=>p.tags))];
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function drawProjects(f="All"){
 $("#filters").innerHTML=tags.map(t=>`<button class="chip${t===f?" on":""}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
 $("#grid").innerHTML=PROJECTS.filter(p=>f==="All"||p.tags.includes(f)).map(p=>`
  <article class="card"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
  <div class="badges">${p.tags.map(t=>`<span>${esc(t)}</span>`).join("")}</div>
  <div class="row"><a href="${p.live}" target="_blank" rel="noopener">Live demo</a><a href="${p.code}" target="_blank" rel="noopener">Source code</a></div></article>`).join("");
}
$("#filters").onclick=e=>{if(e.target.dataset.t)drawProjects(e.target.dataset.t)};
drawProjects();

/* tools */
$("#toolsGrid").innerHTML=Object.entries(TOOLS).map(([g,l])=>`<div><h3>${esc(g)}</h3><ul>${l.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>`).join("");

/* active nav link */
const secs=[...document.querySelectorAll("main section")],as=[...links.querySelectorAll("a")];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)as.forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
secs.forEach(s=>spy.observe(s));

/* contact form */
$("#form").addEventListener("submit",async e=>{
 e.preventDefault();
 const f=e.target,st=$("#status"),d=Object.fromEntries(new FormData(f));
 const set=(m,c)=>{st.textContent=m;st.className=c};
 if(d._gotcha)return;
 if(!d.name.trim()||!d.phone.trim()||!d.message.trim()||!/^\S+@\S+\.\S+$/.test(d.email)){set("Please fill in every field with a valid email address.","err");return}
 if(FORM_ENDPOINT){
  set("Sending…","");
  try{const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d)});
   if(!r.ok)throw 0;f.reset();set("Message sent. Thank you, I will reply soon.","ok")}
  catch(x){set("Message not sent. Please email me directly at "+MY_EMAIL+".","err")}
 }else{
  const body=`Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\n\n${d.message}`;
  location.href=`mailto:${MY_EMAIL}?subject=${encodeURIComponent("Portfolio message from "+d.name)}&body=${encodeURIComponent(body)}`;
  set("Opening your email app to send the message…","ok");
 }
});
