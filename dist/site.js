"use strict";
// Keep existing wiki deep links working after moving the wiki to its own directory.
(() => {
  const wikiIds = new Set(["home","principles","architecture","kernel","desktop","appearance","integration","bridge","ecosystems","connect","mode-manager","gaming","rage","privacy","tor","sentinel","security","build","zorxr","zein","status","documentation"]);
  function preserveWikiLink() {
    const hash = location.hash.slice(1);
    const page = hash.split("--")[0];
    if (hash && wikiIds.has(page)) {
      location.replace("./wiki/" + location.search + location.hash);
    }
  }
  preserveWikiLink();
  window.addEventListener("hashchange", preserveWikiLink);
})();

(() => {
  const desktop = document.getElementById("memory-desktop");
  const canvas = document.getElementById("pixel-world");
  if(!desktop || !canvas) return;
  const ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const motion = document.getElementById("motion-toggle");
  let paused = reduced.matches, frame = 0, timer = null;
  const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h);};
  const colors={sky:"#182f2b",sky2:"#23453b",cloud:"#496556",light:"#d4ddaa",green:"#839d69",dark:"#3c624a",soil:"#75634b"};
  function polygon(points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(Math.round(x),Math.round(y)):ctx.moveTo(Math.round(x),Math.round(y)));ctx.closePath();ctx.fill();}
  function staircase(points,color){polygon(points,color);}
  function draw(t){
    const W=320,H=220;ctx.imageSmoothingEnabled=false;
    rect(0,0,W,H,colors.sky);
    for(let y=0;y<H;y+=10){const band=Math.floor(y/28);rect(0,y,W,10,["#142a28","#19342e","#204035","#284b3c","#305441","#3b6148","#496e51","#5c7657"][Math.min(7,band)]);}
    for(let i=0;i<40;i++){let x=(i*71+13)%W,y=(i*37+11)%119;const bright=(i+t)%13<3;rect(x,y,bright?2:1,bright?2:1,bright?"#e5edc7":"#7f9a7f");}
    // Pixel moon silhouette, using stepped squares instead of anti-aliased paths.
    [[-12,-24,24,48],[-20,-16,40,32],[-24,-8,48,16]].forEach(([x,y,w,h])=>rect(262+x,42+y,w,h,"#c8d7aa"));
    rect(257,27,8,5,"#b1c597");rect(270,48,7,5,"#b1c597");
    for(let i=0;i<3;i++){const x=((t*(i+1)+i*121)%390)-55,y=65+i*28;rect(x,y,35,4,colors.cloud);rect(x+8,y-5,20,5,colors.cloud);rect(x+23,y+4,30,3,colors.cloud);}
    staircase([[0,144],[16,144],[16,128],[34,128],[34,113],[50,113],[50,101],[66,101],[66,123],[82,123],[82,138],[103,138],[103,154],[127,154],[127,170],[0,170]],"#294a39");
    staircase([[182,158],[182,141],[200,141],[200,124],[218,124],[218,112],[235,112],[235,92],[254,92],[254,111],[270,111],[270,129],[284,129],[284,114],[304,114],[304,99],[320,99],[320,180],[182,180]],"#2a4838");
    rect(0,193,320,27,"#375c45");for(let x=0;x<320;x+=13)rect(x,190+(x%4),10,3,"#597c59");
    // Far pixel islands and moving dust.
    for(let i=0;i<3;i++){const x=28+i*118,y=153+(i%2)*17;rect(x,y,30,6,"#79935e");rect(x+4,y+6,22,5,"#5c6949");rect(x+9,y+11,10,6,"#4d5741");}
    const dy=Math.round(Math.sin(t/12)*4),dx=0;
    ctx.save();ctx.translate(dx,dy);
    const parts=[[88,124,144,10,"#a7b879"],[80,134,160,8,"#75965f"],[88,142,144,10,"#8d7852"],[96,152,128,12,"#71634b"],[108,164,104,12,"#65553f"],[124,176,72,10,"#514a3a"],[142,186,36,7,"#403f33"]];
    parts.forEach(a=>rect(...a));
    for(let x=88;x<232;x+=8){rect(x,133+(x%3),6,5,"#b8c78e");if(x%16===8)rect(x,149,5,3,"#a48b60");}
    // Little workstation atop the island.
    rect(144,78,48,41,"#243d32");rect(147,81,42,34,"#b8c8a0");rect(150,84,36,27,"#142d27");rect(153,88,9,2,"#c8e19d");rect(153,93,19,2,"#8bab75");rect(153,98,14,2,"#8bab75");if(t%8<4)rect(168,98,3,2,"#d5f2b5");rect(162,119,12,5,"#b2c195");rect(151,124,35,4,"#4e6245");
    // Original pixel cat, blinking and waving its tail.
    const catX=115,catY=112;
    rect(catX,catY,18,13,"#e5d9b1");rect(catX-1,catY-4,17,11,"#e5d9b1");rect(catX-1,catY-8,5,7,"#e5d9b1");rect(catX+10,catY-8,5,7,"#e5d9b1");rect(catX+1,catY-6,2,3,"#ae876e");rect(catX+11,catY-6,2,3,"#ae876e");rect(catX+2,catY,2,t%33<2?1:3,"#253c31");rect(catX+10,catY,2,t%33<2?1:3,"#253c31");rect(catX+6,catY+3,2,1,"#ae876e");rect(catX+2,catY+12,4,3,"#d7c9a0");rect(catX+12,catY+12,4,3,"#d7c9a0");const tail=t%12<6?0:3;rect(catX+17,catY+6,7,3,"#e5d9b1");rect(catX+22,catY+1-tail,3,8+tail,"#e5d9b1");
    // A small growing sapling on the right.
    rect(209,109,3,15,"#5b5b3e");rect(202,105,9,5,"#a9bb73");rect(211,100,6,7,"#c5d69b");rect(215,108,6,5,"#8eb16f");
    for(let i=0;i<7;i++){const x=90+(i*23)%144,y=197+(t+i*7)%18;rect(x,y,2,2,"#bacb95");}
    ctx.restore();
  }
  function setMotion(value,manual=false){paused=value;document.body.classList.toggle("motion-paused",paused);motion.textContent=paused?"Play motion":"Pause motion";motion.setAttribute("aria-pressed",String(paused));clearInterval(timer);timer=null;draw(frame);if(!paused){timer=setInterval(()=>{frame++;draw(frame);},110)}}
  motion.addEventListener("click",()=>setMotion(!paused,true));reduced.addEventListener?.("change",e=>setMotion(e.matches));setMotion(paused);
  const windows=[...desktop.querySelectorAll("[data-window]")];
  const start=document.getElementById("start-button"),menu=document.getElementById("start-menu");
  const term=document.getElementById("terminal-output"),input=document.getElementById("terminal-input");
  function active(id,focus=true){const w=windows.find(x=>x.dataset.window===id);if(!w)return;w.hidden=false;windows.forEach(x=>x.classList.toggle("active",x===w));if(focus){if(id==="terminal")input.focus({preventScroll:true});else w.focus({preventScroll:true});}}
  function hideMenu(){menu.hidden=true;start.setAttribute("aria-expanded","false")}
  start.addEventListener("click",()=>{menu.hidden=!menu.hidden;start.setAttribute("aria-expanded",String(!menu.hidden))});
  desktop.addEventListener("click",e=>{
    const open=e.target.closest("[data-open]"),close=e.target.closest("[data-close],[data-min]");
    if(open){active(open.dataset.open);hideMenu();}
    else if(close){const id=close.dataset.close||close.dataset.min;const w=windows.find(x=>x.dataset.window===id);w.hidden=true;desktop.querySelector(".task-buttons [data-open='"+id+"']")?.focus();}
    else if(!e.target.closest("#start-menu,#start-button"))hideMenu();
  });
  windows.forEach(w=>w.addEventListener("pointerdown",()=>windows.forEach(x=>x.classList.toggle("active",x===w))));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!menu.hidden){hideMenu();start.focus();}});
  document.getElementById("reset-desktop").addEventListener("click",()=>{windows.forEach(w=>{w.hidden=w.dataset.window==="history";w.style.transform="";});active("terminal",false);hideMenu();term.replaceChildren();write("zorxfy@memory:~$ welcome","prompt");write("One idea. Many small steps. A wish to help.");write("Type help to explore our story.");});
  const replies={
    help:"Available commands: vision, history, tulip, desktop, bridge, connect, gaming, tor, sentinel, privacy, notes, journal, wiki, clear, about",
    about:"This is a simulated terminal. No command executes on your computer. ZORXFY is an independent Linux project, made to help rather than compete.",
    vision:"Not to outdo other systems, but to learn, improve and make everyday work a little lighter. We hope to build a system you spend less time looking after, and one that instead helps look after you.",
    history:"Our small steps: a source-controlled Linux foundation, a graphical session, the Niri + Noctalia desktop design, Bridge and Connect, and a privacy-first direction. We keep learning.",
    tulip:"Tulip remains the current Linux-based kernel foundation. ZORXR is a separate native Rust kernel research project.",
    desktop:"The first graphical session was a small milestone. Silent Desktop now aims for Niri + Noctalia, Time Island, a floating dock and a quiet workspace.",
    bridge:"We hope to help people keep using familiar applications across Linux, Windows, Android, macOS and native ZORXFY. Compatibility requires validation.",
    connect:"The goal: help people connect hardware through native or driverless support and safe, recoverable device configuration.",
    gaming:"Gaming Mode is a planned focused gaming profile. The goal is fewer optional background distractions while retaining security boundaries. Performance and compatibility need testing.",
    tor:"Tor Route aims to give users control of supported TCP and DNS routing through Tor, with leak prevention and explicit recovery. It is not an anonymity guarantee.",
    sentinel:"Sentinel is the native Rust security-service design: process identity, supervision, privilege boundaries and policy enforcement. Runtime integration and enforcement require validation.",
    privacy:"We hope to respect your privacy and help keep your system safe through Zero Telemetry, Rage Mode, Tor Route and Sentinel. Real enforcement must be verified.",
    notes:"Opening Notes.",journal:"Opening Project journal.",wiki:"Open the Wiki using the Start menu or navigation."
  };
  function write(text,cls=""){const p=document.createElement("p");p.textContent=text;if(cls)p.className=cls;term.append(p);while(term.children.length>80)term.firstElementChild.remove();term.scrollTop=term.scrollHeight;}
  document.getElementById("terminal-form").addEventListener("submit",e=>{e.preventDefault();const raw=input.value.trim(),command=raw.toLowerCase();input.value="";if(!command)return;if(command==="clear"){term.replaceChildren();return;}write("zorxfy@memory:~$ "+raw,"prompt");write(Object.hasOwn(replies,command)?replies[command]:"Command not found. Type help.");if(command==="notes")active("notes");if(command==="journal")active("history");});
  const clock=document.getElementById("task-clock");function updateClock(){clock.textContent=new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit",hour12:false});}updateClock();setInterval(updateClock,30000);
})();