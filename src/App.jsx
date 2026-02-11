import { useState, useRef } from "react";
import { useTournamentData } from "./lib/useData";
import logoImg from "./assets/logo.jpeg";

const C={bg:"#070d1a",card:"#0f1520",cardH:"#162036",accent:"#D4AF37",accentDk:"#b8941f",mRed:"#C1272D",mGreen:"#006233",mGreenLt:"#00833e",green:"#22c55e",red:"#ef4444",yellow:"#eab308",blueLt:"#2a5298",txt:"#f1f5f9",muted:"#94a3b8",dim:"#64748b",border:"#1c2640",borderLt:"#2a3a5c"};
const inpS={width:"100%",padding:"10px 14px",borderRadius:10,background:"rgba(10,10,18,.8)",border:`1px solid ${C.border}`,color:C.txt,fontSize:14,fontFamily:"Cairo",outline:"none"};
const btnG={padding:"10px 24px",borderRadius:10,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${C.accent},${C.accentDk})`,color:"#000",fontWeight:800,fontSize:14,fontFamily:"Cairo"};
const btnO={padding:"10px 24px",borderRadius:10,border:`1px solid ${C.border}`,background:"transparent",color:C.muted,fontWeight:700,fontSize:14,fontFamily:"Cairo",cursor:"pointer"};
const ZEL=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cdefs%3E%3Cpattern id='z' patternUnits='userSpaceOnUse' width='40' height='40'%3E%3Cpath d='M20 0L40 10V30L20 40L0 30V10Z' fill='none' stroke='%23D4AF37' stroke-opacity='0.06' stroke-width='.5'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='80' height='80' fill='url(%23z)'/%3E%3C/svg%3E")`;
const fmt=d=>new Date(d).toLocaleDateString("fr-FR",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
const MBrd=()=><div style={{height:3,background:`linear-gradient(90deg,transparent,${C.mRed},${C.accent},${C.mGreen},transparent)`,opacity:.6}}/>;
const Badge=({t,s=48})=>t?.logo?<img src={t.logo} alt="" style={{width:s,height:s,borderRadius:"50%",objectFit:"cover",border:`2px solid ${t.color||C.accent}`}}/>:<div style={{width:s,height:s,borderRadius:"50%",background:`linear-gradient(135deg,${t?.color||"#444"},${t?.color||"#444"}88)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:s*.4,fontWeight:900,color:"#fff",border:"2px solid rgba(255,255,255,.15)"}}>{t?.name?.[0]||"?"}</div>;
const CSS=`*{margin:0;padding:0;box-sizing:border-box}body{background:${C.bg};color:${C.txt};font-family:'Cairo',sans-serif}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:${C.borderLt};border-radius:3px}@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}@keyframes slideIn{from{opacity:0;transform:translateY(28px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}.fadeUp{animation:fadeUp .4s ease both}.slideIn{animation:slideIn .35s cubic-bezier(.16,1,.3,1) both}.hoverCard{transition:all .25s}.hoverCard:hover{transform:translateY(-3px);border-color:${C.accent}!important;box-shadow:0 6px 20px rgba(212,175,55,.1)}.zelBg{background-image:${ZEL}}.goldShim{background:linear-gradient(90deg,${C.accent},#F5D060,${C.accent});background-size:200% 100%;animation:shimmer 3s linear infinite;-webkit-background-clip:text;-webkit-text-fill-color:transparent}@media(max-width:700px){.hideM{display:none!important}.showM{display:flex!important}}@media(min-width:701px){.mobNav{display:none!important}}`;

// Stage translations
const stageLabel=(s)=>({
  "دور المجموعات":"Phase de groupes","نصف النهائي":"Demi-finale","النهائي":"Finale"
}[s]||s);
const posLabel=(p)=>({"حارس":"Gardien","دفاع":"Défenseur","وسط":"Milieu","مهاجم":"Attaquant"}[p]||p);

export default function App(){
  const db=useTournamentData();
  const[page,setPage]=useState("matches");const[selM,setSelM]=useState(null);const[selT,setSelT]=useState(null);const[showR,setShowR]=useState(true);const[aAuth,setAAuth]=useState(false);const[aPw,setAPw]=useState("");const[aTab,setATab]=useState("matches");const[edM,setEdM]=useState(null);const[edT,setEdT]=useState(null);const[evM,setEvM]=useState(null);const[toast,setToast]=useState(null);const[menu,setMenu]=useState(false);
  const ntf=m=>{setToast(m);setTimeout(()=>setToast(null),2200)};
  const tm=id=>db.teams.find(t=>t.id===id);
  const tn=id=>tm(id)?.name||"À déterminer";
  const stand=grp=>db.teams.filter(t=>t.group===grp).map(t=>{let w=0,d=0,l=0,gf=0,ga=0;db.matches.filter(m=>m.status==="finished"&&(m.homeTeam===t.id||m.awayTeam===t.id)).forEach(m=>{const h=m.homeTeam===t.id,s=h?(m.homeScore||0):(m.awayScore||0),c=h?(m.awayScore||0):(m.homeScore||0);gf+=s;ga+=c;if(s>c)w++;else if(s===c)d++;else l++});return{...t,p:w+d+l,w,d,l,gf,ga,gd:gf-ga,pts:w*3+d}}).sort((a,b)=>b.pts-a.pts||b.gd-a.gd||b.gf-a.gf);

  if(db.loading)return<div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:16}}><style>{CSS}</style><img src={logoImg} alt="" style={{width:100,height:100,borderRadius:"50%",objectFit:"cover",border:`3px solid ${C.accent}`,animation:"float 2s ease infinite"}}/><div className="goldShim" style={{fontSize:20,fontWeight:900,fontFamily:"Cairo"}}>Chargement...</div></div>;

  const navI=[{k:"matches",l:"Matchs",i:"⚽"},{k:"standings",l:"Classement",i:"📊"},{k:"teams",l:"Équipes",i:"👥"},{k:"admin",l:"Admin",i:"🔐"}];

  return(
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'Cairo',sans-serif"}}>
      <style>{CSS}</style>

      {toast&&<div style={{position:"fixed",top:76,left:"50%",transform:"translateX(-50%)",zIndex:1100,background:`linear-gradient(135deg,${C.mGreen},${C.accent})`,color:"#fff",padding:"7px 22px",borderRadius:9,fontWeight:800,fontSize:12,boxShadow:"0 4px 18px rgba(212,175,55,.25)"}}>{toast}</div>}

      {/* ═══ RULES POPUP ═══ */}
      {showR&&<div style={{position:"fixed",inset:0,zIndex:1000,background:"rgba(0,0,0,.9)",backdropFilter:"blur(12px)",display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
        <div className="slideIn" style={{background:`linear-gradient(160deg,#0d1428,${C.card})`,borderRadius:26,maxWidth:560,width:"100%",maxHeight:"90vh",overflow:"auto",border:`2px solid ${C.accent}`,position:"relative"}}>
          <div className="zelBg" style={{position:"absolute",inset:0,borderRadius:26,pointerEvents:"none"}}/>
          <div style={{background:`linear-gradient(135deg,${C.mRed}20,${C.accent}28,${C.mGreen}20)`,padding:"22px 20px",textAlign:"center",borderRadius:"24px 24px 0 0",position:"relative"}}>
            <img src={logoImg} alt="" style={{width:110,height:110,borderRadius:"50%",objectFit:"cover",border:`3px solid ${C.accent}`,boxShadow:`0 0 28px rgba(212,175,55,.4)`,marginBottom:8}}/>
            <h2 style={{fontSize:20,fontWeight:900,color:C.accent}}>Tournoi Foot Ramadan</h2>
            <p style={{color:C.muted,fontSize:12}}>TOURNOI FOOT RAMADAN 2026 🇲🇦</p>
            <div style={{display:"flex",justifyContent:"center",gap:6,marginTop:6}}><span style={{width:20,height:3,borderRadius:2,background:C.mRed}}/><span style={{width:20,height:3,borderRadius:2,background:C.accent}}/><span style={{width:20,height:3,borderRadius:2,background:C.mGreen}}/></div>
          </div>
          <MBrd/><div style={{padding:"14px 18px 18px",position:"relative"}}><h3 style={{textAlign:"center",fontSize:15,fontWeight:800,color:C.accent,marginBottom:12}}>☪ Règlement du tournoi ☪</h3>
            {db.rules.map((r,i)=><div key={r.id} className="fadeUp" style={{display:"flex",alignItems:"flex-start",gap:9,padding:"9px 0",borderBottom:i<db.rules.length-1?`1px solid ${C.border}`:"none",animationDelay:`${i*.04}s`,opacity:0}}><span style={{background:`linear-gradient(135deg,${i%2===0?C.mGreen:C.mRed},${C.accent})`,color:"#fff",width:24,height:24,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,flexShrink:0}}>{i+1}</span><span style={{fontSize:12,lineHeight:1.8,color:C.muted}}>{r.content}</span></div>)}
            <button onClick={()=>setShowR(false)} style={{...btnG,width:"100%",marginTop:14,padding:13,fontSize:15}}>🇲🇦 Entrer sur le site 🇲🇦</button>
          </div>
        </div>
      </div>}

      {/* ═══ MATCH MODAL ═══ */}
      {selM&&<div style={{position:"fixed",inset:0,zIndex:500,background:"rgba(0,0,0,.9)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",padding:12,overflowY:"auto"}} onClick={()=>setSelM(null)}>
        <div className="slideIn" onClick={e=>e.stopPropagation()} style={{background:`linear-gradient(150deg,#0a1020,${C.card})`,borderRadius:22,maxWidth:600,width:"100%",maxHeight:"92vh",overflowY:"auto",border:`1px solid ${C.border}`,position:"relative"}}><div className="zelBg" style={{position:"absolute",inset:0,opacity:.1,pointerEvents:"none"}}/>
          <button onClick={()=>setSelM(null)} style={{position:"sticky",top:8,float:"right",marginRight:8,marginTop:8,background:"rgba(255,255,255,.07)",border:"none",borderRadius:"50%",width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:C.txt,fontSize:16,zIndex:10}}>✕</button>
          <div style={{background:`linear-gradient(135deg,${C.mRed}10,${C.accent}12,${C.mGreen}10)`,padding:"24px 18px 14px",textAlign:"center"}}>
            <div style={{fontSize:10,color:C.accent,fontWeight:700}}>{stageLabel(selM.stage)}{selM.group?` - Groupe ${selM.group}`:""}</div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:18,marginTop:10}}>
              <div style={{textAlign:"center"}}><Badge t={tm(selM.homeTeam)} s={58}/><div style={{fontSize:14,fontWeight:800,marginTop:5}}>{tn(selM.homeTeam)}</div></div>
              <div style={{textAlign:"center"}}>{selM.status!=="upcoming"?<div style={{fontSize:34,fontWeight:900}}><span style={{color:selM.homeScore>selM.awayScore?C.accent:C.txt}}>{selM.homeScore}</span><span style={{color:C.dim,margin:"0 5px"}}>-</span><span style={{color:selM.awayScore>selM.homeScore?C.accent:C.txt}}>{selM.awayScore}</span></div>:<div style={{fontSize:24,fontWeight:900,color:C.accent}}>{selM.time}</div>}{selM.status==="live"&&<span style={{background:C.green,color:"#000",padding:"2px 9px",borderRadius:5,fontSize:10,fontWeight:800}}>🔴 EN DIRECT</span>}</div>
              <div style={{textAlign:"center"}}><Badge t={tm(selM.awayTeam)} s={58}/><div style={{fontSize:14,fontWeight:800,marginTop:5}}>{tn(selM.awayTeam)}</div></div>
            </div>
            <div style={{display:"flex",justifyContent:"center",gap:12,marginTop:10,fontSize:10,color:C.dim,flexWrap:"wrap"}}><span>📅 {fmt(selM.date)}</span><span>⏰ {selM.time}</span><span>📍 {selM.stadium}</span></div>
          </div>
          <MBrd/>
          <div style={{padding:18}}>
            {[{t:"Buts",i:"⚽",f:"goal",c:C.accent},{t:"Cartons",i:"🟨",f:null,c:C.yellow},{t:"Remplacements",i:"🔄",f:"sub",c:C.blueLt}].map(sec=>{
              const items=(selM.events||[]).filter(e=>sec.f?e.type===sec.f:(e.type==="yellow"||e.type==="red"));
              if(!items.length)return null;
              return<div key={sec.t} style={{marginBottom:18}}><h3 style={{fontSize:13,fontWeight:800,color:sec.c,marginBottom:7}}>{sec.i} {sec.t}</h3>{items.map((ev,i)=><div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"7px 11px",background:`${sec.c}08`,borderRadius:8,marginBottom:3,border:`1px solid ${C.border}`}}>
                <div style={{display:"flex",alignItems:"center",gap:5,fontSize:12}}>
                  {ev.type==="goal"&&<><span>⚽</span><span style={{fontWeight:700}}>{ev.player}</span></>}
                  {(ev.type==="yellow"||ev.type==="red")&&<><span style={{width:11,height:15,borderRadius:2,background:ev.type==="red"?C.red:C.yellow,display:"inline-block"}}/><span style={{fontWeight:700}}>{ev.player}</span></>}
                  {ev.type==="sub"&&<><span>🔄</span><span style={{color:C.green,fontWeight:700}}>↑{ev.playerIn}</span><span style={{color:C.red,fontWeight:700}}>↓{ev.playerOut}</span></>}
                  <span style={{color:C.dim,fontSize:10}}>({tn(ev.team)})</span>
                </div>
                <span style={{background:ev.type==="red"?C.red:ev.type==="yellow"?C.yellow:sec.c,color:ev.type==="sub"?"#fff":"#000",padding:"2px 8px",borderRadius:5,fontSize:10,fontWeight:800}}>{ev.minute}'</span>
              </div>)}</div>})}
            {(!selM.events||selM.events.length===0)&&<div style={{textAlign:"center",padding:20,color:C.dim}}><div style={{fontSize:32}}>{selM.status==="upcoming"?"⏳":"📋"}</div><div style={{fontSize:12}}>{selM.status==="upcoming"?"Le match n'a pas encore commencé":"Aucun événement enregistré"}</div></div>}
          </div>
        </div>
      </div>}

      {/* ═══ TEAM MODAL ═══ */}
      {selT&&<div style={{position:"fixed",inset:0,zIndex:500,background:"rgba(0,0,0,.9)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",padding:12}} onClick={()=>setSelT(null)}>
        <div className="slideIn" onClick={e=>e.stopPropagation()} style={{background:`linear-gradient(150deg,#0a1020,${C.card})`,borderRadius:22,maxWidth:500,width:"100%",maxHeight:"88vh",overflowY:"auto",border:`1px solid ${C.border}`,position:"relative"}}><div className="zelBg" style={{position:"absolute",inset:0,opacity:.1,pointerEvents:"none"}}/>
          <button onClick={()=>setSelT(null)} style={{position:"sticky",top:8,float:"right",marginRight:8,marginTop:8,background:"rgba(255,255,255,.07)",border:"none",borderRadius:"50%",width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:C.txt,fontSize:16,zIndex:10}}>✕</button>
          <div style={{background:`linear-gradient(135deg,${selT.color}22,transparent)`,padding:"26px 18px 14px",textAlign:"center"}}><Badge t={selT} s={76}/><h2 style={{fontSize:20,fontWeight:900,marginTop:8}}>{selT.name}</h2><span style={{color:C.dim,fontSize:11}}>Groupe {selT.group}</span></div>
          <MBrd/><div style={{padding:18}}><h3 style={{fontSize:14,fontWeight:800,color:C.accent,marginBottom:8}}>Effectif ({selT.players.length} joueurs)</h3>
            {["حارس","دفاع","وسط","مهاجم"].map(pos=>{const pl=selT.players.filter(p=>p.position===pos);if(!pl.length)return null;return<div key={pos} style={{marginBottom:12}}><div style={{fontSize:10,fontWeight:700,color:C.dim,marginBottom:4}}><span style={{width:7,height:7,borderRadius:"50%",background:pos==="حارس"?C.yellow:pos==="دفاع"?C.mRed:pos==="وسط"?C.mGreen:C.accent,display:"inline-block",marginRight:5}}/>{posLabel(pos)}</div>{pl.map(p=><div key={p.id} style={{display:"flex",alignItems:"center",gap:9,padding:"7px 10px",background:"rgba(255,255,255,.02)",borderRadius:8,marginBottom:2,border:`1px solid ${C.border}`}}><span style={{background:`${selT.color}22`,color:selT.color,width:28,height:28,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800}}>{p.number}</span><span style={{fontWeight:700,fontSize:12}}>{p.name}</span></div>)}</div>})}
          </div>
        </div>
      </div>}

      {/* ═══ NAV ═══ */}
      <nav style={{position:"sticky",top:0,zIndex:100,background:"rgba(7,13,26,.96)",backdropFilter:"blur(16px)"}}><MBrd/>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 18px",maxWidth:1100,margin:"0 auto"}}>
          <div style={{display:"flex",alignItems:"center",gap:9,cursor:"pointer"}} onClick={()=>setPage("matches")}><img src={logoImg} alt="" style={{width:42,height:42,borderRadius:"50%",objectFit:"cover",border:`2px solid ${C.accent}`}}/><div><div style={{fontSize:14,fontWeight:900,color:C.accent,lineHeight:1.1}}>Tournoi Ramadan</div><div style={{fontSize:9,color:C.dim}}>TOURNOI FOOT RAMADAN 2026 🇲🇦</div></div></div>
          <div className="hideM" style={{display:"flex",gap:3}}>{navI.map(n=><button key={n.k} onClick={()=>{setPage(n.k);setMenu(false)}} style={{padding:"7px 15px",borderRadius:8,border:"none",cursor:"pointer",fontFamily:"Cairo",background:page===n.k?`linear-gradient(135deg,${C.mGreen},${C.accent})`:"transparent",color:page===n.k?"#fff":C.muted,fontWeight:page===n.k?800:600,fontSize:13,display:"flex",alignItems:"center",gap:4}}><span>{n.i}</span>{n.l}</button>)}</div>
          <button className="showM" onClick={()=>setMenu(!menu)} style={{display:"none",background:"none",border:"none",color:C.accent,cursor:"pointer",fontSize:22}}>☰</button>
        </div>
        {menu&&<div className="mobNav" style={{padding:"0 18px 10px",display:"flex",flexDirection:"column",gap:3}}>{navI.map(n=><button key={n.k} onClick={()=>{setPage(n.k);setMenu(false)}} style={{padding:"10px 12px",borderRadius:8,border:"none",cursor:"pointer",fontFamily:"Cairo",background:page===n.k?`linear-gradient(135deg,${C.mGreen},${C.accent})`:C.card,color:page===n.k?"#fff":C.muted,fontWeight:700,fontSize:13,textAlign:"left",display:"flex",alignItems:"center",gap:7}}><span>{n.i}</span>{n.l}</button>)}</div>}
      </nav>

      {/* ═══ MATCHES PAGE ═══ */}
      {page==="matches"&&<div style={{maxWidth:760,margin:"0 auto",padding:"0 12px 28px"}}>
        <div style={{position:"relative",overflow:"hidden",background:`linear-gradient(135deg,${C.mRed}12,${C.bg},${C.mGreen}12)`,padding:"28px 18px",textAlign:"center"}}><div className="zelBg" style={{position:"absolute",inset:0,opacity:.4}}/><div style={{position:"relative",zIndex:1}}><img src={logoImg} alt="" style={{width:95,height:95,borderRadius:"50%",objectFit:"cover",border:`3px solid ${C.accent}`,boxShadow:`0 0 35px rgba(212,175,55,.3)`,animation:"float 5s ease infinite"}}/><h1 className="goldShim" style={{fontSize:26,fontWeight:900,marginTop:8}}>Tournoi Foot Ramadan 2026</h1><div style={{display:"flex",justifyContent:"center",gap:5,marginTop:8}}><span style={{width:28,height:3,borderRadius:2,background:C.mRed}}/><span style={{width:28,height:3,borderRadius:2,background:C.accent}}/><span style={{width:28,height:3,borderRadius:2,background:C.mGreen}}/></div></div></div>
        {[...new Set(db.matches.map(m=>m.stage))].map(st=><div key={st} style={{marginBottom:26,marginTop:18}}><h2 style={{fontSize:16,fontWeight:800,paddingBottom:3,borderBottom:`2px solid ${C.accent}`,display:"inline-block",marginBottom:12}}>{stageLabel(st)}</h2><div style={{display:"flex",flexDirection:"column",gap:9}}>{db.matches.filter(m=>m.stage===st).map(m=>{const h=tm(m.homeTeam),a=tm(m.awayTeam),fin=m.status==="finished",live=m.status==="live";return<div key={m.id} onClick={()=>setSelM(m)} className="fadeUp hoverCard" style={{background:`linear-gradient(150deg,${C.card},${C.cardH})`,borderRadius:15,padding:"13px 16px",cursor:"pointer",border:`1px solid ${live?C.green:C.border}`,position:"relative",overflow:"hidden"}}><div className="zelBg" style={{position:"absolute",inset:0,opacity:.12,pointerEvents:"none"}}/><div style={{position:"relative",zIndex:1}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:9}}><span style={{background:`${C.mGreen}28`,color:C.accent,padding:"2px 8px",borderRadius:5,fontSize:10,fontWeight:700}}>{stageLabel(m.stage)}{m.group?` - Gr.${m.group}`:""}</span>{live&&<span style={{background:C.green,color:"#000",padding:"2px 8px",borderRadius:5,fontSize:10,fontWeight:800,animation:"pulse 1.5s infinite"}}>🔴 EN DIRECT</span>}{fin&&<span style={{background:`${C.mRed}22`,color:C.mRed,padding:"2px 8px",borderRadius:5,fontSize:10}}>Terminé</span>}</div><div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}><div style={{flex:1,textAlign:"center"}}><Badge t={h} s={46}/><div style={{fontSize:12,fontWeight:800,marginTop:5}}>{h?.name||"À déterminer"}</div></div><div style={{padding:"0 12px",textAlign:"center"}}>{(fin||live)?<div style={{display:"flex",alignItems:"center",gap:7,fontSize:28,fontWeight:900}}><span style={{color:m.homeScore>m.awayScore?C.accent:C.txt}}>{m.homeScore}</span><span style={{color:C.dim,fontSize:16}}>-</span><span style={{color:m.awayScore>m.homeScore?C.accent:C.txt}}>{m.awayScore}</span></div>:<div style={{fontSize:16,fontWeight:800,color:C.accent,background:`rgba(212,175,55,.07)`,padding:"4px 12px",borderRadius:7}}>{m.time}</div>}<div style={{fontSize:10,color:C.dim,marginTop:2}}>{fmt(m.date)}</div></div><div style={{flex:1,textAlign:"center"}}><Badge t={a} s={46}/><div style={{fontSize:12,fontWeight:800,marginTop:5}}>{a?.name||"À déterminer"}</div></div></div><div style={{textAlign:"center",marginTop:7,fontSize:10,color:C.dim}}>📍 {m.stadium}</div></div></div>})}</div></div>)}
      </div>}

      {/* ═══ STANDINGS ═══ */}
      {page==="standings"&&<div style={{maxWidth:860,margin:"0 auto",padding:"18px 12px"}}><div style={{textAlign:"center",marginBottom:24}}><h1 className="goldShim" style={{fontSize:24,fontWeight:900}}>Classement des groupes</h1></div>
        {["A","B"].map(g=>{const st=stand(g);return<div key={g} className="fadeUp" style={{background:C.card,borderRadius:16,marginBottom:18,border:`1px solid ${C.border}`,overflow:"hidden",position:"relative"}}><div className="zelBg" style={{position:"absolute",inset:0,opacity:.08,pointerEvents:"none"}}/><div style={{background:`linear-gradient(135deg,${C.mGreen}12,${C.accent}08)`,padding:"11px 16px",borderBottom:`1px solid ${C.border}`}}><h3 style={{fontSize:16,fontWeight:800}}>⭐ Groupe {g}</h3></div><div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:520}}><thead><tr style={{color:C.dim,fontSize:10,fontWeight:700}}><th style={{padding:"9px 12px",textAlign:"left"}}>#</th><th style={{padding:"9px 12px",textAlign:"left"}}>Équipe</th><th style={{padding:"9px 5px",textAlign:"center"}}>MJ</th><th style={{padding:"9px 5px",textAlign:"center"}}>V</th><th style={{padding:"9px 5px",textAlign:"center"}}>N</th><th style={{padding:"9px 5px",textAlign:"center"}}>D</th><th style={{padding:"9px 5px",textAlign:"center"}}>BP</th><th style={{padding:"9px 5px",textAlign:"center"}}>BC</th><th style={{padding:"9px 5px",textAlign:"center"}}>Diff</th><th style={{padding:"9px 12px",textAlign:"center",color:C.accent}}>Pts</th></tr></thead><tbody>{st.map((t,i)=><tr key={t.id} style={{borderTop:`1px solid ${C.border}`,background:i<2?`${C.mGreen}06`:"transparent"}}><td style={{padding:"10px 12px"}}><span style={{width:20,height:20,borderRadius:"50%",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:10,background:i===0?C.accent:i===1?C.mGreen:C.border,color:i<2?"#fff":C.dim,fontWeight:800}}>{i+1}</span></td><td style={{padding:"10px 12px"}}><div style={{display:"flex",alignItems:"center",gap:7}}><Badge t={t} s={28}/><span style={{fontWeight:700,fontSize:12}}>{t.name}</span></div></td><td style={{textAlign:"center",color:C.muted,fontSize:12}}>{t.p}</td><td style={{textAlign:"center",color:C.green,fontWeight:700,fontSize:12}}>{t.w}</td><td style={{textAlign:"center",color:C.muted,fontSize:12}}>{t.d}</td><td style={{textAlign:"center",color:C.red,fontWeight:700,fontSize:12}}>{t.l}</td><td style={{textAlign:"center",color:C.muted,fontSize:12}}>{t.gf}</td><td style={{textAlign:"center",color:C.muted,fontSize:12}}>{t.ga}</td><td style={{textAlign:"center",color:t.gd>0?C.green:t.gd<0?C.red:C.muted,fontWeight:700,fontSize:12}}>{t.gd>0?"+"+t.gd:t.gd}</td><td style={{textAlign:"center",fontSize:16,fontWeight:900,color:C.accent}}>{t.pts}</td></tr>)}</tbody></table></div></div>})}
      </div>}

      {/* ═══ TEAMS ═══ */}
      {page==="teams"&&<div style={{maxWidth:860,margin:"0 auto",padding:"18px 12px"}}><div style={{textAlign:"center",marginBottom:24}}><h1 className="goldShim" style={{fontSize:24,fontWeight:900}}>Équipes participantes</h1></div><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:12}}>{db.teams.map(t=><div key={t.id} className="fadeUp hoverCard" onClick={()=>setSelT(t)} style={{background:C.card,borderRadius:16,overflow:"hidden",border:`1px solid ${C.border}`,cursor:"pointer"}}><div style={{background:`linear-gradient(135deg,${t.color}28,transparent)`,padding:16,textAlign:"center"}}><Badge t={t} s={64}/><h3 style={{fontSize:17,fontWeight:900,marginTop:8}}>{t.name}</h3><span style={{background:"rgba(255,255,255,.06)",padding:"2px 7px",borderRadius:4,fontSize:10,color:C.muted}}>Groupe {t.group}</span></div><div style={{height:2,background:`linear-gradient(90deg,transparent,${t.color},transparent)`,opacity:.35}}/><div style={{padding:"8px 12px 12px"}}><div style={{fontSize:10,color:C.dim,marginBottom:5,fontWeight:700}}>{t.players.length} joueurs</div>{t.players.slice(0,3).map(p=><div key={p.id} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:`1px solid ${C.border}`,fontSize:11}}><span>#{p.number} {p.name}</span><span style={{color:C.dim,fontSize:9}}>{posLabel(p.position)}</span></div>)}{t.players.length>3&&<div style={{textAlign:"center",color:C.accent,fontSize:10,marginTop:5,fontWeight:700}}>+ {t.players.length-3} autres →</div>}</div></div>)}</div></div>}

      {/* ═══ ADMIN LOGIN ═══ */}
      {page==="admin"&&!aAuth&&<div style={{maxWidth:360,margin:"46px auto",padding:"0 12px",textAlign:"center"}}><div style={{background:C.card,borderRadius:20,padding:32,border:`1px solid ${C.border}`}}><div style={{fontSize:40,marginBottom:10}}>🔐</div><h2 style={{fontSize:18,fontWeight:900,marginBottom:5}}>Panneau d'administration</h2><p style={{color:C.dim,fontSize:11,marginBottom:14}}>Entrez le mot de passe</p><input type="password" value={aPw} onChange={e=>setAPw(e.target.value)} onKeyDown={e=>e.key==="Enter"&&aPw==="ramadan2025"&&setAAuth(true)} placeholder="Mot de passe" style={{...inpS,textAlign:"center",marginBottom:9}}/><button onClick={()=>{if(aPw==="ramadan2025")setAAuth(true);else ntf("❌ Mot de passe incorrect")}} style={{...btnG,width:"100%"}}>Connexion</button></div></div>}

      {/* ═══ ADMIN PANEL ═══ */}
      {page==="admin"&&aAuth&&<div style={{maxWidth:860,margin:"0 auto",padding:"18px 12px"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:18,flexWrap:"wrap",gap:8}}><h1 style={{fontSize:20,fontWeight:900,color:C.accent}}>🔐 Administration</h1><button onClick={()=>{setAAuth(false);setAPw("")}} style={{...btnO,color:C.mRed}}>🚪 Déconnexion</button></div>
        <div style={{display:"flex",gap:5,marginBottom:18,flexWrap:"wrap"}}>{[{k:"matches",l:"⚽ Matchs"},{k:"teams",l:"👥 Équipes"},{k:"rules",l:"📋 Règles"}].map(t=><button key={t.k} onClick={()=>{setATab(t.k);setEdM(null);setEdT(null);setEvM(null)}} style={{padding:"8px 18px",borderRadius:8,cursor:"pointer",fontFamily:"Cairo",border:`1px solid ${aTab===t.k?C.accent:C.border}`,background:aTab===t.k?`linear-gradient(135deg,${C.mGreen},${C.accent})`:C.card,color:aTab===t.k?"#fff":C.muted,fontWeight:800,fontSize:12}}>{t.l}</button>)}</div>

        {/* ADMIN MATCHES */}
        {aTab==="matches"&&<div>
          <button onClick={()=>setEdM({_isNew:true,homeTeam:null,awayTeam:null,date:"2026-03-01",time:"21:30",stadium:"Terrain du quartier",stage:"دور المجموعات",group:"A",status:"upcoming",homeScore:null,awayScore:null})} style={{...btnG,marginBottom:12}}>➕ Ajouter un match</button>
          {edM&&<MatchEditForm m={edM} db={db} ntf={ntf} onDone={()=>setEdM(null)} tn={tn}/>}
          {evM&&<EventEditForm m={evM} db={db} ntf={ntf} onClose={()=>setEvM(null)} tn={tn}/>}
          {db.matches.map(m=><div key={m.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 12px",background:C.card,borderRadius:9,marginBottom:5,border:`1px solid ${C.border}`,flexWrap:"wrap",gap:7}}>
            <div style={{display:"flex",alignItems:"center",gap:7}}><Badge t={tm(m.homeTeam)} s={22}/><div><div style={{fontWeight:700,fontSize:12}}>{tn(m.homeTeam)} vs {tn(m.awayTeam)}</div><div style={{fontSize:10,color:C.dim}}>{stageLabel(m.stage)} • {m.date}{m.status==="finished"?` • ${m.homeScore}-${m.awayScore}`:""}</div></div></div>
            <div style={{display:"flex",gap:4}}>
              <button onClick={()=>{setEvM(m);setEdM(null)}} style={{background:`${C.blueLt}18`,border:"none",borderRadius:6,padding:"4px 9px",cursor:"pointer",color:C.blueLt,fontSize:10,fontWeight:700,fontFamily:"Cairo"}}>📋 Événements</button>
              <button onClick={()=>{setEdM(m);setEvM(null)}} style={{background:`${C.accent}18`,border:"none",borderRadius:6,padding:"4px 9px",cursor:"pointer",color:C.accent,fontSize:12}}>✏️</button>
              <button onClick={async()=>{if(confirm("Supprimer ce match ?")){await db.deleteMatch(m.id);ntf("✓ Supprimé")}}} style={{background:`${C.mRed}12`,border:"none",borderRadius:6,padding:"4px 9px",cursor:"pointer",color:C.mRed,fontSize:12}}>🗑</button>
            </div>
          </div>)}
        </div>}

        {/* ADMIN TEAMS */}
        {aTab==="teams"&&<div>
          <button onClick={()=>setEdT("new")} style={{...btnG,marginBottom:12}}>➕ Ajouter une équipe</button>
          {edT&&<TeamEditForm t={edT==="new"?null:edT} db={db} ntf={ntf} onDone={()=>setEdT(null)}/>}
          {db.teams.map(t=><div key={t.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 12px",background:C.card,borderRadius:9,marginBottom:5,border:`1px solid ${C.border}`}}>
            <div style={{display:"flex",alignItems:"center",gap:9}}><Badge t={t} s={34}/><div><div style={{fontWeight:700,fontSize:12}}>{t.name}</div><div style={{fontSize:10,color:C.dim}}>Groupe {t.group} • {t.players.length} joueurs</div></div></div>
            <div style={{display:"flex",gap:4}}>
              <button onClick={()=>setEdT(t)} style={{background:`${C.accent}18`,border:"none",borderRadius:6,padding:"4px 9px",cursor:"pointer",color:C.accent,fontSize:12}}>✏️</button>
              <button onClick={async()=>{if(confirm("Supprimer ?")){await db.deleteTeam(t.id);ntf("✓")}}} style={{background:`${C.mRed}12`,border:"none",borderRadius:6,padding:"4px 9px",cursor:"pointer",color:C.mRed,fontSize:12}}>🗑</button>
            </div>
          </div>)}
        </div>}

        {/* ADMIN RULES */}
        {aTab==="rules"&&<RulesAdmin db={db} ntf={ntf}/>}
      </div>}

      {/* FOOTER */}
      <MBrd/><div style={{textAlign:"center",padding:"20px 14px 32px",color:C.dim,fontSize:10}}><img src={logoImg} alt="" style={{width:44,height:44,borderRadius:"50%",objectFit:"cover",border:`2px solid ${C.accent}35`,marginBottom:6}}/><div>🏆 Tournoi Foot Ramadan 2026 • 🇲🇦 Ramadan Kareem 🇲🇦</div></div>
    </div>
  );
}

// ═══ ADMIN RULES COMPONENT ═══
function RulesAdmin({db, ntf}){
  const[newR,setNewR]=useState("");
  const[editId,setEditId]=useState(null);
  const[editVal,setEditVal]=useState("");
  return<div>
    <h3 style={{fontSize:16,fontWeight:800,color:C.accent,marginBottom:12}}>📋 Gestion des règles ({db.rules.length})</h3>
    <p style={{fontSize:11,color:C.dim,marginBottom:14}}>Ces règles s'affichent dans la popup à l'entrée du site.</p>
    {db.rules.map((r,i)=><div key={r.id} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 12px",background:C.card,borderRadius:9,marginBottom:5,border:`1px solid ${editId===r.id?C.accent:C.border}`}}>
      <span style={{background:`linear-gradient(135deg,${i%2===0?C.mGreen:C.mRed},${C.accent})`,color:"#fff",width:24,height:24,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,flexShrink:0}}>{i+1}</span>
      {editId===r.id?<div style={{flex:1,display:"flex",gap:5}}>
        <input value={editVal} onChange={e=>setEditVal(e.target.value)} style={{...inpS,flex:1}} autoFocus/>
        <button onClick={async()=>{await db.updateRule(r.id,editVal);setEditId(null);ntf("✓ Modifié")}} style={{...btnG,padding:"6px 14px",fontSize:12}}>✓</button>
        <button onClick={()=>setEditId(null)} style={{...btnO,padding:"6px 14px",fontSize:12}}>✕</button>
      </div>:<>
        <span style={{flex:1,fontSize:12,color:C.muted}}>{r.content}</span>
        <button onClick={()=>{setEditId(r.id);setEditVal(r.content)}} style={{background:`${C.accent}18`,border:"none",borderRadius:6,padding:"4px 9px",cursor:"pointer",color:C.accent,fontSize:12}}>✏️</button>
        <button onClick={async()=>{if(confirm("Supprimer cette règle ?")){await db.deleteRule(r.id);ntf("✓ Supprimé")}}} style={{background:`${C.mRed}12`,border:"none",borderRadius:6,padding:"4px 9px",cursor:"pointer",color:C.mRed,fontSize:12}}>🗑</button>
      </>}
    </div>)}
    <div style={{display:"flex",gap:6,marginTop:14}}>
      <input value={newR} onChange={e=>setNewR(e.target.value)} placeholder="Nouvelle règle..." style={{...inpS,flex:1}} onKeyDown={e=>{if(e.key==="Enter"&&newR.trim()){db.addRule(newR.trim());setNewR("");ntf("✓ Ajouté")}}}/>
      <button onClick={async()=>{if(newR.trim()){await db.addRule(newR.trim());setNewR("");ntf("✓ Ajouté")}}} style={{...btnG,padding:"10px 20px"}}>➕ Ajouter</button>
    </div>
  </div>;
}

// ═══ MATCH EDIT FORM ═══
function MatchEditForm({m,db,ntf,onDone,tn}){
  const[f,setF]=useState({homeTeam:m.homeTeam,awayTeam:m.awayTeam,date:m.date,time:m.time,stadium:m.stadium,stage:m.stage,group:m.group,status:m.status,homeScore:m.homeScore,awayScore:m.awayScore});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  return<div style={{background:C.card,borderRadius:13,padding:18,marginBottom:12,border:`2px solid ${C.accent}`}}>
    <h3 style={{fontSize:14,fontWeight:800,color:C.accent,marginBottom:12}}>{m._isNew?"➕ Ajouter un match":"✏️ Modifier le match"}</h3>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
      <div><label style={{fontSize:10,color:C.dim}}>Domicile</label><select value={f.homeTeam||""} onChange={e=>s("homeTeam",e.target.value||null)} style={inpS}><option value="">À déterminer</option>{db.teams.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
      <div><label style={{fontSize:10,color:C.dim}}>Extérieur</label><select value={f.awayTeam||""} onChange={e=>s("awayTeam",e.target.value||null)} style={inpS}><option value="">À déterminer</option>{db.teams.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
      <div><label style={{fontSize:10,color:C.dim}}>Date</label><input type="date" value={f.date} onChange={e=>s("date",e.target.value)} style={inpS}/></div>
      <div><label style={{fontSize:10,color:C.dim}}>Heure</label><input type="time" value={f.time} onChange={e=>s("time",e.target.value)} style={inpS}/></div>
      <div><label style={{fontSize:10,color:C.dim}}>Stade</label><input value={f.stadium} onChange={e=>s("stadium",e.target.value)} style={inpS}/></div>
      <div><label style={{fontSize:10,color:C.dim}}>Phase</label><select value={f.stage} onChange={e=>s("stage",e.target.value)} style={inpS}><option value="دور المجموعات">Phase de groupes</option><option value="نصف النهائي">Demi-finale</option><option value="النهائي">Finale</option></select></div>
      <div><label style={{fontSize:10,color:C.dim}}>Groupe</label><select value={f.group||""} onChange={e=>s("group",e.target.value||null)} style={inpS}><option value="">Aucun</option><option>A</option><option>B</option></select></div>
      <div><label style={{fontSize:10,color:C.dim}}>Statut</label><select value={f.status} onChange={e=>s("status",e.target.value)} style={inpS}><option value="upcoming">À venir</option><option value="live">En direct</option><option value="finished">Terminé</option></select></div>
      {f.status!=="upcoming"&&<><div><label style={{fontSize:10,color:C.dim}}>Score domicile</label><input type="number" min="0" value={f.homeScore??""} onChange={e=>s("homeScore",e.target.value===""?null:+e.target.value)} style={inpS}/></div><div><label style={{fontSize:10,color:C.dim}}>Score extérieur</label><input type="number" min="0" value={f.awayScore??""} onChange={e=>s("awayScore",e.target.value===""?null:+e.target.value)} style={inpS}/></div></>}
    </div>
    <div style={{display:"flex",gap:7,marginTop:12}}><button onClick={async()=>{if(m._isNew)await db.addMatch(f);else await db.updateMatch(m.id,f);ntf("✓ Enregistré");onDone()}} style={btnG}>✓ Enregistrer</button><button onClick={onDone} style={btnO}>Annuler</button></div>
  </div>;
}

// ═══ EVENT EDIT FORM ═══
function EventEditForm({m,db,ntf,onClose,tn}){
  const[type,setType]=useState("goal");
  const[f,setF]=useState({minute:"",player:"",team:m.homeTeam,playerIn:"",playerOut:""});
  return<div style={{background:C.card,borderRadius:13,padding:18,marginTop:9,border:`1px solid ${C.accent}40`}}>
    <h3 style={{fontSize:14,fontWeight:800,color:C.accent,marginBottom:10}}>📋 Événements : {tn(m.homeTeam)} vs {tn(m.awayTeam)}</h3>
    {(m.events||[]).map((e,i)=><div key={e.id||i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"6px 9px",background:"rgba(255,255,255,.02)",borderRadius:6,marginBottom:2,border:`1px solid ${C.border}`,fontSize:11}}><span>{e.type==="goal"?"⚽":e.type==="yellow"?"🟨":e.type==="red"?"🟥":"🔄"} {e.minute}' {e.type==="sub"?`${e.playerIn}↔${e.playerOut}`:e.player}</span><button onClick={async()=>{await db.deleteEvent(e.id);ntf("✓")}} style={{background:"rgba(239,68,68,.1)",border:"none",borderRadius:4,padding:"2px 6px",cursor:"pointer",color:C.red,fontSize:11}}>🗑</button></div>)}
    <div style={{marginTop:12,padding:12,borderRadius:9,border:`1px dashed ${C.borderLt}`}}>
      <div style={{display:"flex",gap:5,marginBottom:9,flexWrap:"wrap"}}>{[{k:"goal",l:"⚽ But"},{k:"yellow",l:"🟨 Jaune"},{k:"red",l:"🟥 Rouge"},{k:"sub",l:"🔄 Remplacement"}].map(t=><button key={t.k} onClick={()=>setType(t.k)} style={{padding:"4px 11px",borderRadius:6,border:"none",cursor:"pointer",background:type===t.k?C.accent:C.border,color:type===t.k?"#000":C.txt,fontWeight:700,fontSize:11,fontFamily:"Cairo"}}>{t.l}</button>)}</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7}}>
        <div><label style={{fontSize:9,color:C.dim}}>Minute</label><input type="number" min="1" value={f.minute} onChange={e=>setF(p=>({...p,minute:e.target.value}))} style={inpS}/></div>
        <div><label style={{fontSize:9,color:C.dim}}>Équipe</label><select value={f.team} onChange={e=>setF(p=>({...p,team:e.target.value}))} style={inpS}>{m.homeTeam&&<option value={m.homeTeam}>{tn(m.homeTeam)}</option>}{m.awayTeam&&<option value={m.awayTeam}>{tn(m.awayTeam)}</option>}</select></div>
        {type!=="sub"?<div style={{gridColumn:"1/-1"}}><label style={{fontSize:9,color:C.dim}}>Joueur</label><input value={f.player} placeholder="Nom du joueur" onChange={e=>setF(p=>({...p,player:e.target.value}))} style={inpS}/></div>:<><div><label style={{fontSize:9,color:C.dim}}>Entrant</label><input value={f.playerIn} onChange={e=>setF(p=>({...p,playerIn:e.target.value}))} style={inpS}/></div><div><label style={{fontSize:9,color:C.dim}}>Sortant</label><input value={f.playerOut} onChange={e=>setF(p=>({...p,playerOut:e.target.value}))} style={inpS}/></div></>}
      </div>
      <button onClick={async()=>{await db.addEvent(m.id,{type,minute:f.minute,player:f.player,team:f.team,playerIn:f.playerIn,playerOut:f.playerOut});setF({minute:"",player:"",team:m.homeTeam,playerIn:"",playerOut:""});ntf("✓ Ajouté")}} style={{...btnG,marginTop:9,width:"100%"}}>➕ Ajouter</button>
    </div>
    <button onClick={onClose} style={{...btnO,marginTop:9,width:"100%"}}>Fermer</button>
  </div>;
}

// ═══ TEAM EDIT FORM WITH LOGO ═══
function TeamEditForm({t,db,ntf,onDone}){
  const isNew=!t;
  const[f,setF]=useState(t?{name:t.name,group:t.group,color:t.color,logo:t.logo,players:t.players.map(p=>({name:p.name,number:p.number,position:p.position}))}:{name:"",group:"A",color:"#D4AF37",logo:null,players:[]});
  const[np,setNp]=useState({name:"",number:"",position:"مهاجم"});
  const fRef=useRef(null);
  const handleLogo=e=>{const file=e.target.files[0];if(!file)return;const r=new FileReader();r.onload=ev=>setF(p=>({...p,logo:ev.target.result}));r.readAsDataURL(file)};
  return<div style={{background:C.card,borderRadius:13,padding:18,marginBottom:12,border:`2px solid ${C.accent}`}}>
    <h3 style={{fontSize:14,fontWeight:800,color:C.accent,marginBottom:12}}>{isNew?"➕ Ajouter une équipe":"✏️ Modifier l'équipe"}</h3>
    <div style={{textAlign:"center",marginBottom:14}}>
      <div style={{width:84,height:84,borderRadius:"50%",margin:"0 auto 8px",border:`3px dashed ${f.logo?C.accent:C.borderLt}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",overflow:"hidden",background:f.logo?"transparent":C.bg}} onClick={()=>fRef.current?.click()}>{f.logo?<img src={f.logo} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<div><div style={{fontSize:26}}>📷</div><div style={{fontSize:8,color:C.dim}}>Logo</div></div>}</div>
      <input ref={fRef} type="file" accept="image/*" onChange={handleLogo} style={{display:"none"}}/>
      <div style={{display:"flex",justifyContent:"center",gap:5}}><button onClick={()=>fRef.current?.click()} style={{background:`${C.mGreen}18`,border:`1px solid ${C.mGreen}35`,borderRadius:7,padding:"4px 12px",cursor:"pointer",color:C.mGreenLt,fontSize:10,fontWeight:700,fontFamily:"Cairo"}}>{f.logo?"Changer":"📤 Importer"}</button>{f.logo&&<button onClick={()=>setF(p=>({...p,logo:null}))} style={{background:`${C.mRed}12`,border:`1px solid ${C.mRed}28`,borderRadius:7,padding:"4px 12px",cursor:"pointer",color:C.mRed,fontSize:10,fontFamily:"Cairo"}}>🗑</button>}</div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:9,marginBottom:12}}>
      <div><label style={{fontSize:10,color:C.dim}}>Nom</label><input value={f.name} onChange={e=>setF(p=>({...p,name:e.target.value}))} style={inpS}/></div>
      <div><label style={{fontSize:10,color:C.dim}}>Groupe</label><select value={f.group} onChange={e=>setF(p=>({...p,group:e.target.value}))} style={inpS}><option>A</option><option>B</option></select></div>
      <div><label style={{fontSize:10,color:C.dim}}>Couleur</label><input type="color" value={f.color} onChange={e=>setF(p=>({...p,color:e.target.value}))} style={{...inpS,height:36,cursor:"pointer"}}/></div>
    </div>
    <h4 style={{fontSize:12,fontWeight:700,marginBottom:5}}>👥 Joueurs ({f.players.length})</h4>
    {f.players.map((p,i)=><div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"5px 9px",background:"rgba(255,255,255,.02)",borderRadius:6,marginBottom:2,border:`1px solid ${C.border}`,fontSize:11}}><span>#{p.number} {p.name} - {posLabel(p.position)}</span><button onClick={()=>setF(prev=>({...prev,players:prev.players.filter((_,idx)=>idx!==i)}))} style={{background:"rgba(239,68,68,.1)",border:"none",borderRadius:4,padding:"2px 6px",cursor:"pointer",color:C.red,fontSize:11}}>🗑</button></div>)}
    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr auto",gap:5,marginTop:8}}>
      <input placeholder="Nom" value={np.name} onChange={e=>setNp(p=>({...p,name:e.target.value}))} style={inpS}/>
      <input type="number" placeholder="#" value={np.number} onChange={e=>setNp(p=>({...p,number:e.target.value}))} style={inpS}/>
      <select value={np.position} onChange={e=>setNp(p=>({...p,position:e.target.value}))} style={inpS}><option value="حارس">Gardien</option><option value="دفاع">Défenseur</option><option value="وسط">Milieu</option><option value="مهاجم">Attaquant</option></select>
      <button onClick={()=>{if(!np.name)return;setF(p=>({...p,players:[...p.players,{name:np.name,number:+np.number,position:np.position}]}));setNp({name:"",number:"",position:"مهاجم"})}} style={{...btnG,padding:"0 12px",fontSize:16}}>+</button>
    </div>
    <div style={{display:"flex",gap:7,marginTop:12}}><button onClick={async()=>{if(isNew)await db.addTeam(f);else await db.updateTeam(t.id,f);ntf("✓ Enregistré");onDone()}} style={btnG}>✓ Enregistrer</button><button onClick={onDone} style={btnO}>Annuler</button></div>
  </div>;
}
