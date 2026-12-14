
"use strict";
var $=function(id){return document.getElementById(id)};
var CITIES=["Hyderabad","Bengaluru","Chennai","Mumbai","Delhi","Pune","Kochi","Kolkata","Goa","Ahmedabad"];
var AIRLINES=["SkySample Air","DemoJet","MockWings","Fictional Air"];
// deterministic pseudo-random sample data
var seed=42;function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;}
var DEALS=[];
for(var i=0;i<36;i++){
 var a=CITIES[Math.floor(rnd()*CITIES.length)],b=CITIES[Math.floor(rnd()*CITIES.length)];
 if(a===b)b=CITIES[(CITIES.indexOf(a)+3)%CITIES.length];
 var base=2800+Math.floor(rnd()*9000),disc=Math.floor(rnd()*45);
 DEALS.push({id:i+1,from:a,to:b,airline:AIRLINES[Math.floor(rnd()*AIRLINES.length)],
  date:new Date(Date.now()+(3+Math.floor(rnd()*60))*864e5).toISOString().slice(0,10),
  stops:rnd()<0.55?0:1,dur:60+Math.floor(rnd()*240),was:base,
  price:Math.round(base*(100-disc)/100),disc:disc});
}
function fillSelect(el,any){el.innerHTML=(any?'<option value="">Anywhere</option>':"")+
 CITIES.map(function(c){return "<option>"+c+"</option>"}).join("");}
fillSelect($("from"),true);fillSelect($("to"),true);fillSelect($("aTo"),false);
function inr(n){return "₹"+n.toLocaleString("en-IN");}
function render(){
 var from=$("from").value,to=$("to").value,stops=$("stops").value,sort=$("sort").value;
 var max=parseInt($("maxPrice").value,10);
 $("err").textContent="";
 if($("maxPrice").value&&(!(max>0))){$("err").textContent="Max price must be a positive number.";}
 var list=DEALS.filter(function(d){
  return(!from||d.from===from)&&(!to||d.to===to)&&(!stops||String(d.stops)===stops)&&(!max||d.price<=max);});
 list.sort(function(x,y){return sort==="discount"?y.disc-x.disc:sort==="duration"?x.dur-y.dur:
  sort==="date"?x.date.localeCompare(y.date):x.price-y.price;});
 $("summary").textContent=list.length+" simulated deal(s) found.";
 $("results").innerHTML=list.length?list.map(function(d){
  return '<div class="deal"><div><div class="route">'+d.from+" to "+d.to+"</div>"+
  '<div class="meta">'+d.airline+" · "+d.date+" · "+(d.stops?"1 stop":"Non-stop")+" · "+Math.floor(d.dur/60)+"h "+(d.dur%60)+"m</div>"+
  (d.disc>=25?'<span class="tag">'+d.disc+"% OFF (simulated)</span>":"")+
  '</div><div style="text-align:right"><div class="was">'+inr(d.was)+'</div><div class="price">'+inr(d.price)+
  '</div><div class="meta">per person · sample fare</div></div></div>';}).join("")
  :"<p>No simulated deals match those filters. Try widening the price or route.</p>";
}
["from","to","stops","sort","maxPrice"].forEach(function(id){
 $(id).addEventListener("input",render);$(id).addEventListener("change",render);});
render();
// alerts
function loadAlerts(){try{return JSON.parse(localStorage.getItem("p125-alerts"))||[]}catch(e){return[]}}
function saveAlerts(a){try{localStorage.setItem("p125-alerts",JSON.stringify(a))}catch(e){}}
var alerts=loadAlerts();
function renderAlerts(){
 $("alerts").innerHTML=alerts.length?alerts.map(function(a,i){
  return '<div class="deal"><div><b>To '+a.to+"</b> under "+inr(a.price)+
  '<div class="meta">'+a.email+" · "+(a.lastCheck||"not checked yet")+'</div></div>'+
  '<div><button class="small" data-check="'+i+'">Check now (simulated)</button> '+
  '<button class="small ghost" data-del="'+i+'">Delete</button></div></div>';}).join("")
  :"<p>No alerts yet. Create one above.</p>";
 Array.prototype.forEach.call($("alerts").querySelectorAll("[data-del]"),function(b){
  b.onclick=function(){alerts.splice(+b.dataset.del,1);saveAlerts(alerts);renderAlerts();};});
 Array.prototype.forEach.call($("alerts").querySelectorAll("[data-check]"),function(b){
  b.onclick=function(){var a=alerts[+b.dataset.check];
   var hits=DEALS.filter(function(d){return d.to===a.to&&d.price<=a.price;});
   a.lastCheck=hits.length?("Simulated check: "+hits.length+" sample deal(s) under your price — cheapest "+inr(Math.min.apply(null,hits.map(function(d){return d.price})))+". No email sent.")
    :"Simulated check: no sample deals under your price yet. No email sent.";
   saveAlerts(alerts);renderAlerts();};});
}
$("alertForm").addEventListener("submit",function(e){e.preventDefault();
 var price=parseInt($("aPrice").value,10),email=$("aEmail").value.trim();
 $("aErr").textContent="";$("aOk").textContent="";
 if(!(price>0)){$("aErr").textContent="Enter a target price above ₹0.";return;}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){$("aErr").textContent="Enter a valid email (stored locally only).";return;}
 alerts.push({to:$("aTo").value,price:price,email:email,lastCheck:""});
 saveAlerts(alerts);renderAlerts();
 $("aOk").textContent="Alert saved locally (simulated — no email will be sent).";
});
renderAlerts();
