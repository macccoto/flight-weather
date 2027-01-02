// METAR・TAF・ノータムの略語に、日本語の意味を添える。原文は変えず、下に足すだけ。
// ボタンで出し入れする(localStorage "wxpage.ja")。3つのページで共通。
(()=>{
// ノータムでよく出る略語。意味が文脈で変わりやすい語(TO・AS・ALL など)は入れない
const NOTAM={"U/S":"使用できない","OBST":"障害物","LGT":"灯火","LGTD":"灯火あり","PSN":"位置","ELEV":"標高","HGT":"高さ","AMSL":"平均海面からの高さ","AGL":"地面からの高さ","SFC":"地表","FT":"フィート","NM":"海里","FL":"フライトレベル","UNL":"上限なし",
"RWY":"滑走路","TWY":"誘導路","APN":"駐機場","AD":"飛行場","THR":"滑走路の末端","HEL":"ヘリコプター","ACFT":"航空機","FLT":"飛行","OPS":"運航・運用","OPR":"運用(者)","CLSD":"閉鎖","AVBL":"利用できる","WIP":"工事中","CONST":"建設・工事","MAINT":"整備・保守",
"DUE TO":"〜のため","DUE":"〜のため","FM":"〜から","TL":"〜まで","BTN":"〜の間","EXC":"〜を除く","INCL":"〜を含む","HOL":"休日","DLY":"毎日","SR":"日の出","SS":"日没","H24":"24時間","HR":"時間","MIN":"分・最低","EST":"予定(見込み)","PERM":"恒久","TEMPO":"一時的","CHG":"変更","CNL":"取り消し",
"ATS":"航空交通業務","ATC":"航空交通管制","TWR":"飛行場管制(塔)","APP":"進入管制","GND":"地上(管制)","ATIS":"飛行場情報放送","AFIS":"飛行場情報業務","FREQ":"周波数","CTR":"管制圏","FIR":"飛行情報区","RTE":"経路","RDO":"無線",
"VOR":"超短波全方向式無線標識","DME":"距離測定装置","TACAN":"戦術航法装置","VORTAC":"VORとTACANの併設局","NDB":"無指向性無線標識","ILS":"計器着陸装置","LOC":"ローカライザー","GP":"グライドパス","RNAV":"広域航法","RNP":"航法性能要件","GNSS":"衛星航法","RAIM":"GPSの信頼性監視",
"SID":"標準計器出発方式","STAR":"標準計器到着方式","IAP":"計器進入方式","INST":"計器","APCH":"進入","DEP":"出発","ARR":"到着","VFR":"有視界飛行方式","IFR":"計器飛行方式","PROC":"方式・手順",
"ACT":"活動・作動","TRG":"訓練","EXER":"演習","MIL":"軍・自衛隊","CIV":"民間","UAV":"無人航空機","UAS":"無人航空機システム","PJE":"パラシュート降下","FIREWORKS":"花火","BALLOON":"気球","CRANE":"クレーン","TOWER":"塔・鉄塔","CHIMNEY":"煙突","MAST":"支柱","POLE":"柱","BUILDING":"建物","WINDMILL":"風車",
"WI":"〜の範囲内","RADIUS":"半径","CENTER":"中心","BOUNDED BY":"〜で囲まれた","FLW":"次の","FLWS":"次のとおり","EITHER SIDE OF":"〜の両側","ALT":"高度","ALTN":"代替","CAT":"区分(カテゴリー)",
"PAPI":"進入角指示灯","ALS":"進入灯","REDL":"滑走路灯","RCLL":"滑走路中心線灯","TDZ":"接地帯","TORA":"離陸滑走に使える長さ","TODA":"離陸に使える長さ","ASDA":"加速停止に使える長さ","LDA":"着陸に使える長さ",
"PWR":"電源","EQPT":"装置","FAC":"施設","INFO":"情報","PPR":"事前の許可が必要","PN":"事前の通知が必要","CTC":"連絡する","CLR":"許可","EXP":"予期せよ","CTL":"管理・制御","RMK":"備考","REF":"参照","MET":"気象","RVR":"滑走路視距離","NIL":"なし","SN":"雪"};
const esc=s=>s.replace(/[.*+?^${}()|[\]\\\/]/g,"\\$&");
const RE=new RegExp("(?<![A-Z0-9/])("+Object.keys(NOTAM).sort((a,b)=>b.length-a.length).map(esc).join("|")+")(?![A-Z0-9/])","g");
const notam=text=>{const found=[...new Set([...text.matchAll(RE)].map(m=>m[1]))];return found.map(k=>[k,NOTAM[k]]);};

// METAR・TAF は、語ごとに読む。分からない語は何も出さない
const COVER={FEW:"少し(1〜2/8)",SCT:"まばら(3〜4/8)",BKN:"多い(5〜7/8)",OVC:"全天(8/8)"};
const GENUS={CU:"積雲",SC:"層積雲",ST:"層雲",NS:"乱層雲",AS:"高層雲",AC:"高積雲",CB:"積乱雲",TCU:"塔状積雲",CI:"巻雲",CS:"巻層雲",CC:"巻積雲"};
const DESC={MI:"地表の",PR:"一部の",BC:"散在する",DR:"低い地吹雪の",BL:"高い地吹雪の",SH:"にわかの",TS:"雷を伴う",FZ:"着氷性の"};
const WX={DZ:"霧雨",RA:"雨",SN:"雪",SG:"霧雪",PL:"凍雨",GR:"ひょう",GS:"あられ",BR:"もや",FG:"霧",FU:"煙",VA:"火山灰",DU:"ちり",SA:"砂",HZ:"煙霧",PO:"じん旋風",SQ:"スコール",FC:"竜巻",SS:"砂じんあらし",DS:"ちりあらし"};
const FIX={METAR:"定時の実況",SPECI:"臨時の実況",TAF:"飛行場の予報",AMD:"修正した予報",COR:"訂正",AUTO:"自動観測",NOSIG:"今後2時間、大きな変化なし",BECMG:"次第にこの状態へ変わる",TEMPO:"一時的にこの状態になる",NSW:"目立つ天気は終わる",CAVOK:"視程10km以上で、低い雲や悪天なし",NSC:"運航に影響する雲なし",NCD:"雲を検出せず",SKC:"雲なし",RMK:"ここから備考",PROB30:"確率30%",PROB40:"確率40%",WS:"ウインドシア",CNL:"取り消し",NIL:"なし"};
const ft=v=>(Number(v)*100).toLocaleString()+"ft";
const temp=v=>(v[0]==="M"?"-"+Number(v.slice(1)):String(Number(v)))+"℃";
const when=(d,h,m)=>Number(d)+"日"+h+(m?":"+m:"時");
function weather(t){
  const m=/^(RE)?([-+]|VC)?(MI|PR|BC|DR|BL|SH|TS|FZ)?((?:DZ|RA|SN|SG|PL|GR|GS|BR|FG|FU|VA|DU|SA|HZ|PO|SQ|FC|SS|DS)*)$/.exec(t);
  if(!m||!(m[3]||m[4])) return null;
  const what=(m[4].match(/../g)||[]).map(k=>WX[k]).join("と");
  const body=what?(m[3]?DESC[m[3]]:"")+what:m[3]==="TS"?"雷":m[3]==="SH"?"にわか雨":null;
  if(!body) return null;
  return (m[1]?"少し前まで: ":"")+(m[2]==="-"?"弱い":m[2]==="+"?"強い":m[2]==="VC"?"周辺に":"")+body;
}
function token(t,taf){
  let m;
  if(FIX[t]) return FIX[t];
  if((m=/^(\d\d)(\d\d)(\d\d)Z$/.exec(t))) return when(m[1],m[2],m[3])+" UTC の"+(taf?"発表":"観測");
  if((m=/^(\d\d)(\d\d)\/(\d\d)(\d\d)$/.exec(t))) return when(m[1],+m[2])+"〜"+when(m[3],+m[4])+"(UTC)";
  if((m=/^FM(\d\d)(\d\d)(\d\d)$/.exec(t))) return when(m[1],m[2],m[3])+" UTC から";
  if((m=/^(FM|TL|AT)(\d\d)(\d\d)$/.exec(t))) return m[2]+":"+m[3]+" UTC "+({FM:"から",TL:"まで",AT:"に"})[m[1]];
  if((m=/^(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?(KT|MPS)$/.exec(t))){
    const u=m[4]==="KT"?"kt":"m/s";
    if(m[1]==="000"&&+m[2]===0) return "風は静穏";
    return (m[1]==="VRB"?"風向は不定、":"風は"+m[1]+"°から ")+Number(m[2])+u+(m[3]?"(最大"+Number(m[3])+u+")":"");
  }
  if((m=/^(\d{3})V(\d{3})$/.exec(t))) return "風向が"+m[1]+"°〜"+m[2]+"°で変わる";
  if(/^\d{4}$/.test(t)) return t==="9999"?"視程10km以上":"視程 "+Number(t).toLocaleString()+"m";
  if((m=/^R(\d\d[LRC]?)\/([PM]?)(\d{4})(?:V([PM]?)(\d{4}))?([UDN]?)$/.exec(t))){
    const v=(p,n)=>Number(n)+"m"+(p==="P"?"超":p==="M"?"未満":"");
    return "滑走路"+m[1]+"の視距離 "+v(m[2],m[3])+(m[5]?"〜"+v(m[4],m[5]):"")+({U:"(良くなる傾向)",D:"(悪くなる傾向)",N:"(変化なし)","":""})[m[6]];
  }
  if((m=/^(FEW|SCT|BKN|OVC)(\d{3}|\/\/\/)(CB|TCU|\/\/\/)?$/.exec(t))) return "雲 "+COVER[m[1]]+"、雲底 "+(m[2]==="///"?"不明":ft(m[2]))+(GENUS[m[3]]?"("+GENUS[m[3]]+")":"");
  if((m=/^VV(\d{3}|\/\/\/)$/.exec(t))) return "鉛直視程 "+(m[1]==="///"?"不明":ft(m[1]));
  if((m=/^(\d)(CU|SC|ST|NS|AS|AC|CB|TCU|CI|CS|CC)(\d{3})$/.exec(t))) return "雲量"+m[1]+"/8の"+GENUS[m[2]]+"、雲底 "+ft(m[3]);
  if((m=/^(M?\d\d)\/(M?\d\d)?$/.exec(t))) return "気温 "+temp(m[1])+(m[2]?"、露点 "+temp(m[2]):"");
  if((m=/^Q(\d{4})$/.exec(t))) return "QNH "+Number(m[1])+"hPa";
  if((m=/^A(\d\d)(\d\d)$/.exec(t))) return "高度計規正値 "+m[1]+"."+m[2]+"inHg";
  if((m=/^(TX|TN)(M?\d\d)\/(\d\d)(\d\d)Z$/.exec(t))) return (m[1]==="TX"?"最高":"最低")+"気温 "+temp(m[2])+"("+when(m[3],+m[4])+" UTC)";
  return weather(t);
}
function metar(raw){
  const words=raw.replace(/=$/,"").trim().split(/\s+/), taf=words[0]==="TAF", out=[];
  let station=false;
  for(const w of words){
    if(!station&&/^R[JO][A-Z0-9]{2}$/.test(w)){ station=true; continue; }
    const v=token(w,taf); if(v) out.push([w,v]);
  }
  return out;
}
if(typeof module!=="undefined"){ module.exports={metar,notam}; return; }

let on=false; try{ on=localStorage.getItem("wxpage.ja")==="1"; }catch(e){}
const TARGET="#wxlist .wx pre, .ntitem pre, .ntit pre, .it pre, .pop pre, .ntpop pre";
const css=document.createElement("style");
css.textContent=".jabar{display:flex;justify-content:flex-end;margin:6px 0}"
 +".jabtn{min-height:36px;padding:2px 12px;font:inherit;font-size:.85rem;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:8px}"
 +".jabtn[aria-pressed=true]{background:var(--accent);color:var(--bg);font-weight:700}"
 +".jagloss{margin:4px 0 0;padding:4px 8px;border-left:3px solid var(--accent);font-size:.8rem;line-height:1.5}"
 +".jagloss b{font-family:ui-monospace,monospace;margin-right:.4em}"
 +".jagloss span{display:inline-block;margin-right:1em}.jagloss.lines span{display:block}"
 +".pop .jagloss,.ntpop .jagloss{color:#1d2420;border-color:#1f6b4f}"
 +"@media print{.jabar{display:none!important}}";
document.head.append(css);

function add(){
  for(const pre of document.querySelectorAll(TARGET)){
    if(pre.nextElementSibling?.classList.contains("jagloss")) continue;
    const isWx=!!pre.closest("#wxlist"), list=(isWx?metar:notam)(pre.textContent);
    const box=document.createElement("div"); box.className="jagloss"+(isWx?" lines":"");
    for(const [k,v] of list){ const s=document.createElement("span"), b=document.createElement("b"); b.textContent=k; s.append(b,v); box.append(s); }
    box.hidden=!list.length; pre.after(box);
  }
}
function apply(){
  for(const b of document.querySelectorAll(".jabtn")){ b.setAttribute("aria-pressed",on); b.textContent=on?"略語の日本語を隠す":"略語の日本語を出す"; }
  if(on) add(); else for(const e of document.querySelectorAll(".jagloss")) e.remove();
}
function bar(before){
  const d=document.createElement("div"), b=document.createElement("button"); d.className="jabar"; b.type="button"; b.className="jabtn";
  b.onclick=()=>{ on=!on; try{ localStorage.setItem("wxpage.ja",on?"1":"0"); }catch(e){} apply(); };
  d.append(b); before.before(d);
}
for(const id of ["wxlist","ntlist","map"]){
  const el=document.getElementById(id);
  if(el&&!(id==="map"&&document.getElementById("ntlist"))) bar(el);
}
let waiting=false;
new MutationObserver(()=>{ if(!on||waiting) return; waiting=true; requestAnimationFrame(()=>{ waiting=false; if(on) add(); }); })
  .observe(document.body,{childList:true,subtree:true});
apply();
})();
