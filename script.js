/* Live date for the camera stamp (MM.DD.'YY) */
(function(){var d=new Date(),p=function(n){return String(n).padStart(2,"0")};
document.getElementById("dt").textContent=p(d.getMonth()+1)+"."+p(d.getDate())+".'"+String(d.getFullYear()).slice(2)})();
var words=["clear dashboards.","working automations.","actionable insights.","smooth operations."],wi=0,ci=0,del=false,tw=document.getElementById("tw");
function type(){var w=words[wi];ci+=del?-1:1;tw.textContent=w.slice(0,ci);var t=del?35:75;
if(!del&&ci===w.length){del=true;t=1500}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;t=350}setTimeout(type,t)}type();
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,n=+el.dataset.n,d=+(el.dataset.d||0),s=el.dataset.s||"",st=null;
function f(t){st=st||t;var p=Math.min((t-st)/1400,1);el.textContent=(n*(1-Math.pow(1-p,3))).toFixed(d)+s;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f);co.unobserve(el)})});
document.querySelectorAll("[data-n]").forEach(function(el){co.observe(el)});
document.querySelectorAll(".card").forEach(function(c){c.onclick=function(){c.classList.toggle("open");c.querySelector(".more").textContent=c.classList.contains("open")?"Hide ↑":"Details ↓"}});
document.querySelectorAll(".chip").forEach(function(b){b.onclick=function(){document.querySelectorAll(".chip").forEach(function(x){x.classList.remove("on")});b.classList.add("on");
document.querySelectorAll(".sk span").forEach(function(s){s.classList.toggle("hide",b.dataset.f!=="all"&&s.dataset.c!==b.dataset.f)})}});
var Q=["jack of all trades, master of none, but oftentimes better than a master of one","decisions are portals","there is a seat waiting for you at tables you haven't even seen","rejection is redirection","everything is easy when you're crazy about it, but nothing is easy when you're lazy about it","be the coolest person you know"],qi=0,$=function(i){return document.getElementById(i)};
function sh(){$("qt").textContent="\u201C"+Q[qi]+"\u201D";$("qn").textContent=(qi+1)+" / "+Q.length}
$("ob").onclick=function(){$("cv").hidden=true;$("cv").style.display="none";$("pg").hidden=false;sh()};
$("cb").onclick=function(){$("pg").hidden=true;$("cv").style.display="flex"};
$("nx").onclick=function(){qi=(qi+1)%Q.length;sh()};$("pv").onclick=function(){qi=(qi+Q.length-1)%Q.length;sh()};
(function(){var r=document.documentElement,b=$("th");function set(t){r.dataset.theme=t;b.textContent=t==="dark"?"\u2600\ufe0f":"\ud83c\udf19";try{localStorage.setItem("th",t)}catch(e){}}
var t="light";try{t=localStorage.getItem("th")||"light"}catch(e){}set(t);b.onclick=function(){set(r.dataset.theme==="dark"?"light":"dark")}})();
var secs=[].slice.call(document.querySelectorAll("section")),as=document.querySelectorAll(".links a");
addEventListener("scroll",function(){var y=scrollY+120,cur="";secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id});as.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+cur)})});

document.querySelectorAll(".snap").forEach(function(p){p.addEventListener("click",function(){document.querySelectorAll(".snap").forEach(function(x){x.classList.remove("up")});p.classList.add("up")})});
