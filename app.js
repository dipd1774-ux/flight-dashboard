const $=s=>document.querySelector(s);
const flights=[
 {air:"Air India",code:"AI 129",logo:"AI",dep:"08:40",arr:"21:05",duration:"9h 55m",price:742,stops:"Non-stop"},
 {air:"Emirates",code:"EK 501",logo:"E",dep:"10:15",arr:"23:20",duration:"10h 35m",price:817,stops:"1 stop"},
 {air:"Qatar Airways",code:"QR 004",logo:"QR",dep:"12:30",arr:"01:45",duration:"10h 45m",price:869,stops:"1 stop"},
 {air:"British Airways",code:"BA 139",logo:"BA",dep:"14:10",arr:"03:25",duration:"9h 45m",price:932,stops:"Non-stop"},
 {air:"Lufthansa",code:"LH 756",logo:"LH",dep:"17:55",arr:"07:30",duration:"10h 05m",price:1006,stops:"1 stop"},
 {air:"Etihad Airways",code:"EY 018",logo:"EY",dep:"20:20",arr:"09:50",duration:"10h 00m",price:1077,stops:"1 stop"}
];
let activeTrip="One way";
function render(){
 let q=$("#filter").value.toLowerCase(), list=flights.filter(f=>f.air.toLowerCase().includes(q));
 if($("#sort").value==="price")list.sort((a,b)=>a.price-b.price);
 if($("#sort").value==="duration")list.sort((a,b)=>parseInt(a.duration)-parseInt(b.duration));
 $("#flightList").innerHTML=list.map(f=>`<article class="flight-card"><div class="airline"><div class="air-logo">${f.logo}</div><div><b>${f.air}</b><small>${f.code} · ${f.stops}</small></div></div><div class="time"><div><b>${f.dep}</b><small>${($("#from").value.match(/\((.*?)\)/)||[])[1]||"LHR"}</small></div><span class="duration">${f.duration}<i class="dash"></i></span><div><b>${f.arr}</b><small>${($("#to").value.match(/\((.*?)\)/)||[])[1]||"BOM"}</small></div></div><div class="price"><b>$${f.price.toLocaleString("en-US")}</b><small>per person</small></div><button class="book" data-code="${f.code}">BOOK NOW</button></article>`).join("")||'<div class="panel">No matching airlines. Try another search.</div>';
 $("#resultCount").textContent=`(${list.length})`; $("#flightCount").textContent=list.length;
 document.querySelectorAll(".book").forEach(b=>b.addEventListener("click",()=>{let f=flights.find(x=>x.code===b.dataset.code);$("#modalText").textContent=`${f.air} ${f.code} · $${f.price}. This is sample data. No real reservation or payment will be made.`;$("#modal").classList.remove("hidden")}));
}
function toast(t){$("#toast").textContent=t;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2300)}
$("#searchBtn").onclick=()=>{let from=$("#from").value.trim(),to=$("#to").value.trim();if(!from||!to){toast("Enter both departure and destination.");return}$("#routeFrom").textContent=(from.match(/\((.*?)\)/)||[])[1]||"FROM";$("#routeTo").textContent=(to.match(/\((.*?)\)/)||[])[1]||"TO";render();toast("Demo flight results updated.")};
$("#swap").onclick=()=>{let a=$("#from").value;$("#from").value=$("#to").value;$("#to").value=a};
$("#filter").oninput=render;$("#sort").onchange=render;
document.querySelectorAll(".trip").forEach(b=>b.onclick=()=>{document.querySelectorAll(".trip").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeTrip=b.dataset.trip;toast(`${activeTrip} selected`)});
$("#hamb").onclick=()=>$("#sidebar").classList.toggle("open");
$("#closeModal").onclick=()=>$("#modal").classList.add("hidden");$("#confirmDemo").onclick=()=>{$("#modal").classList.add("hidden");toast("Demo only — no ticket was booked.")};
const pageCopy={wallet:["Wallet","Your demo wallet balance is $2,450.00. Real payments are not connected."],reports:["Reports","Booking and spending reports will appear here when you connect a real data source."],statistics:["Statistics","Your travel analytics overview. These are illustrative demo figures."],flights:["Flights","Search and compare sample flights using the dashboard search panel."],settings:["Settings","Customize your dashboard appearance."]};
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>{document.querySelectorAll(".nav").forEach(x=>x.classList.remove("active"));b.classList.add("active");let key=b.dataset.page;$("#sidebar").classList.remove("open");$("#pageTitle").textContent=key==="dashboard"?"Flight overview":pageCopy[key][0];$("#dashboardPage").classList.toggle("hidden",key!=="dashboard");$("#otherPage").classList.toggle("hidden",key==="dashboard");if(key!=="dashboard"){let c=pageCopy[key];$("#otherTitle").textContent=c[0];$("#otherText").textContent=c[1];$("#settingsArea").innerHTML=key==="settings"?`<div class="setting-row"><span>Colour theme</span><button id="themeBtn">Toggle dark mode</button></div><div class="setting-row"><span>Accent colour</span><button id="accentBtn">Change accent</button></div><div class="setting-row"><span>App version</span><b>1.0.0 demo</b></div>`:"";if(key==="settings"){$("#themeBtn").onclick=()=>{document.body.classList.toggle("dark");toast("Theme changed.")};$("#accentBtn").onclick=()=>{document.documentElement.style.setProperty("--gold",getComputedStyle(document.documentElement).getPropertyValue("--gold").trim()==="#d7b43b"?"#7eb7a0":"#d7b43b");toast("Accent colour changed.")}}}});
render();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));