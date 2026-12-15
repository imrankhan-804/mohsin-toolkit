const tools = [
  {name:"YouTube",category:"apps",icon:"▶",desc:"Watch videos, explore creators and discover new content.",url:"https://www.youtube.com/",tag:"VIDEO"},
  {name:"Google Drive",category:"apps",icon:"☁",desc:"Store, organize and share your files in the cloud.",url:"https://drive.google.com/",tag:"STORAGE"},
  {name:"Gmail",category:"apps",icon:"✉",desc:"Access your email and manage your inbox.",url:"https://mail.google.com/",tag:"EMAIL"},
  {name:"YouTube Studio",category:"apps",icon:"▣",desc:"Manage your channel, videos and creator analytics.",url:"https://studio.youtube.com/",tag:"CREATOR"},
  {name:"Google Photos",category:"apps",icon:"▧",desc:"Browse and organize your photo library.",url:"https://photos.google.com/",tag:"PHOTOS"},
  {name:"ChatGPT",category:"ai",icon:"✳",desc:"AI assistant for learning, writing, coding and ideas.",url:"https://chatgpt.com/",tag:"AI ASSISTANT"},
  {name:"Google Gemini",category:"ai",icon:"✧",desc:"Explore Google's AI assistant and creative tools.",url:"https://gemini.google.com/",tag:"AI ASSISTANT"},
  {name:"Claude",category:"ai",icon:"◈",desc:"AI assistant for analysis, writing and problem solving.",url:"https://claude.ai/",tag:"AI ASSISTANT"},
  {name:"Canva",category:"ai",icon:"✿",desc:"Create presentations, graphics and social content.",url:"https://www.canva.com/",tag:"DESIGN"},
  {name:"Remove.bg",category:"web",icon:"▧",desc:"Remove image backgrounds with an online tool.",url:"https://www.remove.bg/",tag:"IMAGE"},
  {name:"QR Code Monkey",category:"web",icon:"▦",desc:"Create QR codes for links, text and more.",url:"https://www.qrcode-monkey.com/",tag:"QR CODE"},
  {name:"TinyURL",category:"web",icon:"↗",desc:"Create shorter links from long URLs.",url:"https://tinyurl.com/",tag:"LINKS"},
  {name:"Speedtest",category:"web",icon:"⌁",desc:"Check your internet connection performance.",url:"https://www.speedtest.net/",tag:"NETWORK"},
  {name:"Fast.com",category:"web",icon:"ϟ",desc:"Quickly check your download speed.",url:"https://fast.com/",tag:"NETWORK"},
  {name:"Calculator.net",category:"web",icon:"＋",desc:"Use online calculators for everyday tasks.",url:"https://www.calculator.net/",tag:"CALCULATOR"},
  {name:"PUBG Mobile",category:"gaming",icon:"◉",desc:"Visit the official PUBG Mobile website.",url:"https://www.pubgmobile.com/",tag:"GAMING"},
  {name:"Google Play",category:"gaming",icon:"▷",desc:"Discover Android apps, games and updates.",url:"https://play.google.com/store",tag:"ANDROID"},
  {name:"Steam",category:"gaming",icon:"◍",desc:"Explore PC games and the Steam community.",url:"https://store.steampowered.com/",tag:"PC GAMING"},
  {name:"GitHub",category:"links",icon:"⌘",desc:"Host code, manage repositories and collaborate.",url:"https://github.com/",tag:"DEVELOPMENT"},
  {name:"Vercel",category:"links",icon:"▲",desc:"Deploy websites and frontend projects.",url:"https://vercel.com/",tag:"DEPLOYMENT"},
  {name:"Cloudflare",category:"links",icon:"☁",desc:"Explore web performance and security services.",url:"https://www.cloudflare.com/",tag:"WEB"},
  {name:"Google",category:"links",icon:"G",desc:"Search the web and find useful information.",url:"https://www.google.com/",tag:"SEARCH"},
  {name:"Latest Release",category:"downloads",icon:"⇩",desc:"Download the latest Mohsin Toolkit release from GitHub.",url:"https://github.com/",tag:"PROJECT DOWNLOAD"}
];
const grid=document.getElementById("toolGrid"), search=document.getElementById("searchInput");
let activeFilter="all", favoritesOnly=false, listMode=false;
const favorites=new Set(JSON.parse(localStorage.getItem("mohsinToolkitFavorites")||"[]"));
const titles={all:["Explore tools","A hand-picked set of useful destinations and utilities."],apps:["Apps","Everyday platforms and services."],ai:["AI tools","Explore assistants and creative AI services."],web:["Web utilities","Useful tools for common online tasks."],gaming:["Gaming","Gaming destinations and useful companion services."],downloads:["Downloads","Project releases and downloadable resources."],links:["Quick links","Useful destinations for your digital workflow."]};
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(){
 const q=search.value.trim().toLowerCase();
 const shown=tools.filter(t=>(activeFilter==="all"||t.category===activeFilter)&&(!favoritesOnly||favorites.has(t.name))&&(!q||(t.name+" "+t.desc+" "+t.category+" "+t.tag).toLowerCase().includes(q)));
 grid.classList.toggle("list-mode",listMode);
 grid.innerHTML=shown.map(t=>`<article class="tool-card"><div class="tool-top"><div class="tool-icon">${esc(t.icon)}</div><span class="tool-category">${esc(t.tag)}</span><button class="favorite ${favorites.has(t.name)?"active":""}" data-fav="${esc(t.name)}" aria-label="Toggle ${esc(t.name)} favorite">${favorites.has(t.name)?"♥":"♡"}</button></div><div><h3>${esc(t.name)}</h3><p>${esc(t.desc)}</p></div><a class="tool-open" href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">Open resource <span>↗</span></a></article>`).join("");
 document.getElementById("emptyState").hidden=shown.length!==0;
 document.getElementById("toolCount").textContent=tools.length.toString().padStart(2,"0");
 document.getElementById("allCount").textContent=tools.length;
 document.getElementById("sectionTitle").textContent=favoritesOnly?"Your favorites":titles[activeFilter][0];
 document.getElementById("sectionDescription").textContent=favoritesOnly?"Your saved shortcuts, stored on this device.":titles[activeFilter][1];
 document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("active",!favoritesOnly&&b.dataset.filter===activeFilter));
 document.getElementById("clearSearch").hidden=!search.value;
}
function filter(cat){activeFilter=cat;favoritesOnly=false;render();}
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>filter(b.dataset.filter)));
grid.addEventListener("click",e=>{const b=e.target.closest("[data-fav]");if(!b)return;const n=b.dataset.fav;favorites.has(n)?favorites.delete(n):favorites.add(n);localStorage.setItem("mohsinToolkitFavorites",JSON.stringify([...favorites]));render();toast(favorites.has(n)?"Added to favorites":"Removed from favorites");});
function showFavorites(){favoritesOnly=true;render();document.querySelectorAll("[data-filter]").forEach(b=>b.classList.remove("active"));}
document.getElementById("favoritesBtn").addEventListener("click",showFavorites);document.getElementById("sideFavorites").addEventListener("click",showFavorites);
search.addEventListener("input",render);document.getElementById("clearSearch").addEventListener("click",()=>{search.value="";render();search.focus();});
document.getElementById("resetFilters").addEventListener("click",()=>{search.value="";filter("all");});
document.getElementById("gridView").addEventListener("click",()=>{listMode=false;document.getElementById("gridView").classList.add("selected");document.getElementById("listView").classList.remove("selected");render();});
document.getElementById("listView").addEventListener("click",()=>{listMode=true;document.getElementById("listView").classList.add("selected");document.getElementById("gridView").classList.remove("selected");render();});
document.getElementById("themeBtn").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("mohsinToolkitTheme",document.body.classList.contains("light")?"light":"dark");});
if(localStorage.getItem("mohsinToolkitTheme")==="light")document.body.classList.add("light");
document.addEventListener("keydown",e=>{if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();search.focus();}if(e.key==="Escape"&&document.activeElement===search){search.value="";render();search.blur();}});
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),1900);}
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("backTop").addEventListener("click",e=>{e.preventDefault();window.scrollTo({top:0,behavior:"smooth"});});
const textInput=document.getElementById("textInput");
function updateTextStats(){const v=textInput.value;document.getElementById("textStats").textContent=`${v.length} characters · ${v.trim()?v.trim().split(/\s+/).length:0} words`;}
textInput.addEventListener("input",updateTextStats);
document.querySelectorAll("[data-case]").forEach(b=>b.addEventListener("click",()=>{const v=textInput.value;const mode=b.dataset.case;textInput.value=mode==="upper"?v.toUpperCase():mode==="lower"?v.toLowerCase():v.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());updateTextStats();}));
const jsonInput=document.getElementById("jsonInput"),jsonStatus=document.getElementById("jsonStatus");
function jsonAction(minify){try{const parsed=JSON.parse(jsonInput.value);jsonInput.value=JSON.stringify(parsed,null,minify?0:2);jsonStatus.textContent="Valid JSON · "+(minify?"minified":"formatted");toast("JSON processed successfully");}catch(e){jsonStatus.textContent="Invalid JSON: "+e.message;toast("Please check your JSON syntax");}}
document.getElementById("formatJson").addEventListener("click",()=>jsonAction(false));document.getElementById("minifyJson").addEventListener("click",()=>jsonAction(true));
const factors={m:1,km:1000,cm:.01,mi:1609.344,ft:.3048};
function convert(){const n=Number(document.getElementById("unitValue").value||0),from=document.getElementById("unitFrom").value,to=document.getElementById("unitTo").value;const out=n*factors[from]/factors[to];document.getElementById("unitResult").textContent=`${Number(out.toPrecision(8)).toLocaleString()} ${to}`;}
["unitValue","unitFrom","unitTo"].forEach(id=>document.getElementById(id).addEventListener("input",convert));convert();
const length=document.getElementById("passwordLength");length.addEventListener("input",()=>document.getElementById("lengthValue").textContent=length.value);
document.getElementById("generatePassword").addEventListener("click",()=>{const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*+-_";const bytes=new Uint32Array(Number(length.value));crypto.getRandomValues(bytes);document.getElementById("passwordOutput").value=Array.from(bytes,b=>chars[b%chars.length]).join("");toast("Password generated on this device");});
document.getElementById("copyPassword").addEventListener("click",async()=>{const v=document.getElementById("passwordOutput").value;if(!v)return toast("Generate a password first");try{await navigator.clipboard.writeText(v);toast("Copied to clipboard");}catch{toast("Clipboard permission unavailable");}});
let installPrompt;const installBtn=document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;installBtn.hidden=false;});
installBtn.addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installBtn.hidden=true;});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("Service worker unavailable",err)));
render();
