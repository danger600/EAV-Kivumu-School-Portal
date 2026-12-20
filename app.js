const initialStudents = [
 ["NSANZIMANA Marcel","Guel"],["MUTURE Joseph","Street"],["IRAGENA Adolphe","Netwoa"],["MUH... Fabrice","Sadi"],["DUT... Bienvenue","Jafari"],["MUGISHA Emmanuel","Minere"],["MUTURE Kal...","Nsali"],["SHIMIRWA Kevin","Ora"],["WUTITE Christian","Justin"],["SANGWA Olivier","Coster (Chief)"],["MUNEZERO Innocent","Wilson"],["AB... Elyse","Wilson"],["SANO Nick","Adolphe"],["NSUTI Trac...","Rwand..."],["MUGABO James","Git"],["IGY... Damien","Ham... Small"],["HAKIZIMANA Valens","Databuri"],["REMY NSANZ...","Danger"],["MANZI Blaise","Shifoli"],["NIYIKUN... Gentil","Wilpon"],["KAM... Frank","Olilya"],["Alexandre","Buring..."],["K... Pacifique","Blue main"],["H...","Chazo"]
].map((s,i)=>({id:i+1,number:i+1,name:s[0],nickname:s[1],status:"review"}));
const readStore=(key,fallback)=>{try{const value=localStorage.getItem(key);return value?JSON.parse(value):fallback;}catch{return fallback;}};
let students=readStore("remy-class-students",initialStudents);
let groups=readStore("remy-class-groups",[]);
if(!Array.isArray(students))students=initialStudents;
if(!Array.isArray(groups))groups=[];
const $=id=>document.getElementById(id);
const save=()=>{try{localStorage.setItem("remy-class-students",JSON.stringify(students));localStorage.setItem("remy-class-groups",JSON.stringify(groups));}catch{alert("Unable to save in this browser. Check browser storage permissions.");}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderStudents(){
 const q=$("searchInput").value.toLowerCase(),sort=$("sortSelect").value;
 let list=students.filter(s=>(s.name+" "+s.nickname).toLowerCase().includes(q));
 if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
 if(sort==="nickname")list.sort((a,b)=>a.nickname.localeCompare(b.nickname));
 if(sort==="number")list.sort((a,b)=>a.number-b.number);
 $("studentRows").innerHTML=list.map(s=>`<tr><td>${String(s.number).padStart(2,"0")}</td><td class="student-name">${esc(s.name)}</td><td><span class="nickname">${esc(s.nickname||"Not added")}</span></td><td><span class="status ${s.status==="review"?"review":""}">${s.status==="review"?"Review spelling":"Verified"}</span></td><td class="row-actions"><button data-edit="${s.id}">Edit</button></td></tr>`).join("")||'<tr><td colspan="5">No matching students found.</td></tr>';
 $("studentCount").textContent=students.length;$("heroCount").textContent=students.length;$("nicknameCount").textContent=students.filter(s=>String(s.nickname||"").trim()).length;
}
function renderGroups(){
 $("groupCount").textContent=groups.length;
 $("groupsGrid").innerHTML=groups.length?groups.map(g=>`<article class="group-card"><h3>${esc(g.name)}</h3><p>${esc(g.focus||"Class collaboration group")}</p><div class="member-pills">${g.members.map(id=>students.find(s=>s.id===id)).filter(Boolean).map(s=>`<span>${esc(s.name.split(" ")[0])}</span>`).join("")}</div><div class="group-foot"><span>${g.members.length} members</span><button data-delete-group="${g.id}">Remove group</button></div></article>`).join(""):'<div class="empty">No study groups created yet. Select “Create group” to organize classmates.</div>';
}
function openStudent(s){$("studentDialogTitle").textContent=s?"Edit student":"Add student";$("studentId").value=s?.id||"";$("studentName").value=s?.name||"";$("studentNickname").value=s?.nickname||"";$("studentStatus").value=s?.status||"verified";$("studentDialog").showModal();}
$("addStudentBtn").onclick=()=>openStudent(null);
$("studentRows").onclick=e=>{const id=Number(e.target.dataset.edit);if(id)openStudent(students.find(s=>s.id===id));};
$("studentForm").onsubmit=e=>{if(e.submitter?.value==="cancel")return;e.preventDefault();const id=Number($("studentId").value),data={name:$("studentName").value.trim(),nickname:$("studentNickname").value.trim(),status:$("studentStatus").value};if(!data.name)return;if(id)students=students.map(s=>s.id===id?{...s,...data}:s);else{const next=Math.max(0,...students.map(s=>s.id))+1;students.push({id:next,number:students.length+1,...data});}save();renderStudents();renderGroups();$("studentDialog").close();};
$("addGroupBtn").onclick=()=>{$("groupMembers").innerHTML=students.map(s=>`<option value="${s.id}">${esc(s.name)} — ${esc(s.nickname)}</option>`).join("");$("groupName").value="";$("groupFocus").value="";$("groupDialog").showModal();};
$("groupForm").onsubmit=e=>{if(e.submitter?.value==="cancel")return;e.preventDefault();const members=[...$("groupMembers").selectedOptions].map(o=>Number(o.value));if(!$("groupName").value.trim())return;groups.push({id:Date.now(),name:$("groupName").value.trim(),focus:$("groupFocus").value.trim(),members});save();renderGroups();$("groupDialog").close();};
$("groupsGrid").onclick=e=>{const id=Number(e.target.dataset.deleteGroup);if(id&&confirm("Remove this study group?")){groups=groups.filter(g=>g.id!==id);save();renderGroups();}};
$("searchInput").oninput=renderStudents;$("sortSelect").onchange=renderStudents;
$("exportBtn").onclick=()=>{const rows=[["No.","Student name","Nickname","Status"],...students.sort((a,b)=>a.number-b.number).map(s=>[s.number,s.name,s.nickname,s.status])];const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="remy-l5-swd-students.csv";a.click();URL.revokeObjectURL(a.href);};
renderStudents();renderGroups();

// Installable PWA support (no server-side code or database required).
let deferredInstallPrompt = null;
const installButton = document.getElementById("installBtn");
const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installButton && !isStandalone()) installButton.hidden = false;
});

if (installButton) {
  installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) {
      alert("To install: open your browser menu and choose 'Install app' or 'Add to Home screen'.");
      return;
    }
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installButton.hidden = true;
  });
}

window.addEventListener("appinstalled", () => {
  if (installButton) installButton.hidden = true;
  deferredInstallPrompt = null;
});

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.warn("Offline support could not be enabled:", error);
    });
  });
}
