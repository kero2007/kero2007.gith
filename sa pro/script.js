let C=[{id:1,code:"CS101",name:"Intro to Programming",ins:"Dr. Ahmed",day:"Sun",time:"09:00",cap:30,en:28,pre:""},
{id:2,code:"IS201",name:"Systems Analysis",ins:"Dr. Mona",day:"Mon",time:"11:00",cap:25,en:20,pre:"CS101"},
{id:3,code:"DB301",name:"Databases",ins:"Dr. Omar",day:"Sun",time:"09:00",cap:40,en:10,pre:""},
{id:4,code:"NW210",name:"Networks",ins:"Dr. Sara",day:"Tue",time:"13:00",cap:35,en:35,pre:""}];
let S=[{name:"Ali"},{name:"Mona"}],DONE=[],u=null,R=[],pg="login",sel=null,msg="",err=false,q="";
const $=s=>document.getElementById(s);
function go(p,i){pg=p;if(i)sel=i;msg="";draw()}
function say(t,e){msg=t;err=!!e;draw()}
function login(){u={name:$("em").value.split("@")[0]||"user",role:$("rl").value};go(u.role=="admin"?"admin":"dash")}
function reg(id){const c=C.find(x=>x.id==id);
if(R.includes(id))return say("Already registered.",1);
if(c.pre&&!DONE.includes(c.pre))return say("Rejected: prerequisite "+c.pre+" not completed.",1);
if(c.en>=c.cap)return say("Rejected: course is full.",1);
if(R.some(r=>{const o=C.find(x=>x.id==r);return o.day==c.day&&o.time==c.time}))return say("Rejected: time conflict.",1);
c.en++;R.push(id);say("Registration confirmed for "+c.code)}
function drop(id){R=R.filter(x=>x!=id);C.find(x=>x.id==id).en--;say("Course dropped.")}
function signup(){S.push({name:$("sn").value||"new"});pg="login";say("Account created. You can login now.")}
function editC(id){const c=C.find(x=>x.id==id);const n=prompt("New capacity",c.cap);if(n)c.cap=+n;say("Course updated.")}
function delS(i){S.splice(i,1);say("Student removed.")}
function add(){C.push({id:Date.now(),code:$("cd").value,name:$("nm").value,ins:"TBA",day:"Mon",time:"10:00",cap:+$("cp").value||30,en:0,pre:""});say("Course added.")}
function del(id){C=C.filter(x=>x.id!=id);say("Course deleted.")}
function draw(){
$("nav").innerHTML=u?`<a onclick="go('dash')">Dashboard</a><a onclick="go('list')">Courses</a><a onclick="go('sched')">My Schedule</a>${u.role=="admin"?"<a onclick=\"go('admin')\">Admin</a>":""}<a onclick="u=null;go('login')">Logout</a>`:"<b>Course Registration</b>";
let h=msg?`<div class="m ${err?"e":""}">${msg}</div>`:"";
if(pg=="login")h+=`<div class="c"><h2>Login</h2><input id="em" placeholder="Email"><input id="pw" type="password" placeholder="Password"><select id="rl"><option value="student">Student</option><option value="admin">Administrator</option></select><button onclick="login()">Login</button><button onclick="go('signup')">Sign up</button></div>`;
if(pg=="signup")h+=`<div class="c"><h2>Sign up</h2><input id="sn" placeholder="Name"><input placeholder="Email"><input type="password" placeholder="Password"><button onclick="signup()">Create account</button><button onclick="go('login')">Back</button></div>`;
if(pg=="dash")h+=`<div class="c"><h2>Welcome, ${u.name}</h2><p>Registered courses: ${R.length}</p><button onclick="go('list')">Browse courses</button><button onclick="go('sched')">My schedule</button></div>`;
if(pg=="list")h+=`<input placeholder="Search courses..." value="${q}" oninput="q=this.value;draw();this.focus()">`+C.filter(c=>(c.name+c.code).toLowerCase().includes(q.toLowerCase())).map(c=>`<div class="c"><b>${c.code}</b> ${c.name}<br>${c.day} ${c.time} · Seats ${c.en}/${c.cap}<br><button onclick="go('det',${c.id})">Details</button><button onclick="reg(${c.id})">Register</button></div>`).join("");
if(pg=="det"){const c=C.find(x=>x.id==sel);h+=`<div class="c"><h2>${c.code} ${c.name}</h2><p>Instructor: ${c.ins}<br>Time: ${c.day} ${c.time}<br>Seats: ${c.en}/${c.cap}<br>Prerequisite: ${c.pre||"None"}</p><button onclick="reg(${c.id})">Register</button><button onclick="go('list')">Back</button></div>`}
if(pg=="sched")h+=`<div class="c"><h2>My Schedule</h2>${R.length?"<table><tr><th>Course</th><th>Day</th><th>Time</th><th></th></tr>"+R.map(id=>{const c=C.find(x=>x.id==id);return`<tr><td>${c.code}</td><td>${c.day}</td><td>${c.time}</td><td><button class="r" onclick="drop(${id})">Drop</button></td></tr>`}).join("")+"</table>":"No courses yet."}</div>`;
if(pg=="admin")h+=`<div class="c"><h2>Admin Dashboard</h2><input id="cd" placeholder="Code"><input id="nm" placeholder="Course name"><input id="cp" type="number" placeholder="Capacity"><button onclick="add()">Add course</button></div>`+C.map(c=>`<div class="c">${c.code} ${c.name} (${c.en}/${c.cap}) <button onclick="editC(${c.id})">Edit</button><button class="r" onclick="del(${c.id})">Delete</button></div>`).join("")+`<div class="c"><h3>Students</h3>`+S.map((s,i)=>`<div>${s.name} <button class="r" onclick="delS(${i})">Remove</button></div>`).join("")+"</div>";
$("app").innerHTML=h}
draw();