
// ====
//  SHARE -- send annual agenda to housekeeper
// ====
const EJS_PUBLIC_KEY  = 'hQboEnOmZ-aQ99SwJ';
const EJS_SERVICE_ID  = 'service_33bfe78';
const EJS_TEMPLATE_ID = 'template_kengwy1';
const LOGO_B64 = 'data:image/png;base64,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';
const SHARE_EMAIL_KEY = 'vc_emails_v2';

const MONTHS_EMAIL = ['Janvier','F\u00e9vrier','Mars','Avril','Mai','Juin','Juillet','Ao\u00fbt','Septembre','Octobre','Novembre','D\u00e9cembre'];
const WDAYS_EMAIL  = ['L','M','M','J','V','S','D'];

// ---- Modal open/close ----
let shareMode = 'email';

function setShareMode(mode){
  shareMode = mode;
  const modes = ['email','whatsapp','sms'];
  modes.forEach(m=>{
    const btn = document.getElementById('share-mode-'+m);
    const active = m===mode;
    const colors = {email:'#6C63FF', whatsapp:'#25D366', sms:'#FF8C00'};
    btn.style.borderColor = active ? colors[m] : 'rgba(255,255,255,.15)';
    btn.style.background  = active ? 'rgba('+hexToRgb(colors[m])+','+'0.25)' : 'rgba(255,255,255,.06)';
    btn.style.color       = active ? '#fff' : 'rgba(240,238,255,.5)';
  });
  document.getElementById('share-email-wrap').style.display = mode==='email' ? 'block' : 'none';
  document.getElementById('share-tel-wrap').style.display   = mode!=='email' ? 'block' : 'none';
  // Update send button label
  const labels = {email:'Envoyer par email', whatsapp:'Ouvrir WhatsApp', sms:'Ouvrir SMS'};
  document.getElementById('share-send-btn').childNodes[1].textContent = ' '+labels[mode];
}

function hexToRgb(hex){
  const r=parseInt(hex.slice(1,3),16), g=parseInt(hex.slice(3,5),16), b=parseInt(hex.slice(5,7),16);
  return r+','+g+','+b;
}

function openShareModal(){
  const ys = new Set();
  BOOKINGS.forEach(b=>{ ys.add(b.arrDate.getFullYear()); ys.add(b.depDate.getFullYear()); });
  const sel = document.getElementById('share-year');
  const cur = new Date().getFullYear();
  sel.innerHTML = '';
  [...ys].filter(y=>y>2020).sort().forEach(y=>{
    const o=document.createElement('option'); o.value=y; o.textContent=y;
    if(y===cur) o.selected=true;
    sel.appendChild(o);
  });
  try{
    const saved=JSON.parse(localStorage.getItem(SHARE_EMAIL_KEY)||'{}');
    if(saved.staff) document.getElementById('share-email').value=saved.staff;
    if(saved.tel)   document.getElementById('share-tel').value=saved.tel;
  }catch(e){}
  document.getElementById('share-status').style.display='none';
  setShareMode('email');
  const ov=document.getElementById('share-overlay');
  ov.style.display='flex';
  setTimeout(()=>document.getElementById('share-email').focus(),100);
}

function closeShareModal(e) {
  document.getElementById('share-overlay').style.display = 'none';
}

// ---- Email HTML builders (same as notifications.html) ----
function shareWrapHtml(body, title){
  return '<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"/></head>'+
    '<body style="margin:0;padding:0;background:#f0f0f0;font-family:Arial,Helvetica,sans-serif">'+
    '<div style="max-width:580px;margin:20px auto;background:#ffffff;border-radius:10px;overflow:hidden">'+
    '<div style="background:linear-gradient(135deg,#6C63FF,#FF6B9D);padding:18px 28px 20px">'+
    '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr>'+
    '<td style="vertical-align:middle;padding-right:14px">'+
    '<img src="'+LOGO_B64+'" alt="Villa Corsu" style="width:54px;height:54px;object-fit:contain;background:#fff;border-radius:50%;padding:5px;display:block"/>'+
    '</td><td style="vertical-align:middle">'+
    '<div style="font-size:10px;font-weight:700;color:rgba(255,255,255,.75);letter-spacing:1px;text-transform:uppercase;margin-bottom:3px">La Villa Corsu</div>'+
    '<div style="font-size:18px;font-weight:800;color:#fff">'+title+'</div>'+
    '</td></tr></table>'+
    '</div>'+
    '<div style="padding:24px 28px">'+body+'</div>'+
    '<div style="padding:12px 28px;background:#f8f8f8;font-size:11px;color:#bbb;text-align:center">'+
    'Villa Corsu \u00b7 Laetitia & Fred</div>'+
    '</div></body></html>';
}

function shareCalendarHtml(year, bookings){
  const css='<style>'+
    '.ec{font-family:Arial,sans-serif}'+
    '.mh{font-size:13px;font-weight:700;color:#6C63FF;padding:5px 0 4px;border-bottom:2px solid #6C63FF;margin-bottom:5px}'+
    '.mw{display:table;width:100%;table-layout:fixed;border-collapse:collapse;margin-bottom:16px}'+
    '.mr{display:table-row}.mc{display:table-cell;width:14.28%;text-align:center;padding:2px 1px;font-size:11px}'+
    '.dh{font-weight:700;color:#ccc;font-size:9px;text-transform:uppercase;padding:3px 0;display:block}'+
    '.d{border-radius:3px;padding:4px 1px;line-height:1;display:block}'+
    '.f{color:#ccc;background:#f7f7f7}.b{background:#6C63FF;color:#fff;font-weight:700}'+
    '.ci{background:linear-gradient(to right,#f7f7f7 35%,#FF8C00 35%);color:#fff;font-weight:700}'+
    '.co{background:linear-gradient(to right,#FF8C00 65%,#f7f7f7 65%);color:#fff;font-weight:700}'+
    '.bt{background:#E53935;color:#fff;font-weight:700}'+
    '</style>';
  let html=css+'<div class="ec">';
  for(let m=0;m<12;m++){
    const mS=new Date(year,m,1),mE=new Date(year,m+1,0,23,59,59);
    const mBk=bookings.filter(b=>b.arrDate<=mE&&b.depDate>mS);
    if(!mBk.length) continue;
    let dow=mS.getDay(); dow=dow===0?6:dow-1;
    const ld=new Date(year,m+1,0).getDate();
    html+='<div class="mh">'+MONTHS_EMAIL[m]+' '+year+'</div>';
    html+='<div class="mw"><div class="mr">';
    WDAYS_EMAIL.forEach(d=>{ html+='<div class="mc"><span class="dh">'+d+'</span></div>'; });
    html+='</div>';
    const cells=[];
    for(let i=0;i<dow;i++) cells.push('<div class="mc"></div>');
    for(let d=1;d<=ld;d++){
      const t=new Date(year,m,d).getTime();
      let cls='f',ci=false,co=false;
      for(const b of mBk){
        const at=b.arrDate.getTime(),dt=b.depDate.getTime();
        if(t===at) ci=true; if(t===dt) co=true; if(t>=at&&t<dt) cls='b';
      }
      if(ci&&co) cls='bt'; else if(ci) cls='ci'; else if(co) cls='co';
      cells.push('<div class="mc"><span class="d '+cls+'">'+d+'</span></div>');
    }
    for(let i=0;i<cells.length;i+=7) html+='<div class="mr">'+cells.slice(i,i+7).join('')+'</div>';
    html+='</div>';
  }
  return html+'</div>';
}

function shareAgendaHtml(year){
  const bk=BOOKINGS
    .filter(b=>b.arrDate.getFullYear()===year||b.depDate.getFullYear()===year)
    .sort((a,b)=>a.arrDate-b.arrDate);
  if(!bk.length) return shareWrapHtml('<p style="color:#888">Aucun s\u00e9jour pour '+year+'.</p>','Planning '+year);
  const fmtS=d=>d.toLocaleDateString('fr-FR',{day:'2-digit',month:'short',year:'numeric'});
  const rows=bk.map((b,i)=>{
    const bg=b.isOwner?'#f0fdf4':(i%2?'#fff':'#fafafa');
    const icon=b.isOwner?'\uD83C\uDFE1 ':'\uD83D\uDC64 ';
    const nameCol=b.isOwner?'#2a7a6a':'#333';
    return '<tr style="background:'+bg+'">'+
    '<td style="padding:9px 11px;font-size:14px;font-weight:700;color:'+nameCol+';text-transform:capitalize;border-bottom:1px solid #eee">'+icon+b.name+'</td>'+
    '<td style="padding:9px 11px;font-size:13px;color:#555;border-bottom:1px solid #eee">'+fmtS(b.arrDate)+'</td>'+
    '<td style="padding:9px 11px;font-size:13px;color:#555;border-bottom:1px solid #eee">'+fmtS(b.depDate)+'</td>'+
    '<td style="padding:9px 11px;font-size:13px;color:#555;border-bottom:1px solid #eee;text-align:center">'+b.nights+' n</td>'+
    '<td style="padding:9px 11px;font-size:13px;color:#555;border-bottom:1px solid #eee;text-align:center">'+(b.isOwner?'--':b.vis+' p')+'</td>'+
    '</tr>';
  }).join('');
  const body=
    '<p style="margin:0 0 4px;font-size:20px;font-weight:700;color:#333">Planning '+year+'</p>'+
    '<p style="margin:0 0 22px;font-size:13px;color:#888">'+bk.length+' s\u00e9jour'+(bk.length>1?'s':'')+' -- sans les prix</p>'+
    '<p style="margin:0 0 10px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#bbb;border-bottom:1px solid #eee;padding-bottom:5px">Calendrier</p>'+
    shareCalendarHtml(year,bk)+
    '<p style="margin:18px 0 10px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#bbb;border-bottom:1px solid #eee;padding-bottom:5px">Liste des s\u00e9jours</p>'+
    '<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">'+
    '<tr style="background:#6C63FF">'+
    '<th style="padding:8px 11px;text-align:left;font-size:10px;color:#fff;text-transform:uppercase">Locataire</th>'+
    '<th style="padding:8px 11px;text-align:left;font-size:10px;color:#fff;text-transform:uppercase">Arriv\u00e9e</th>'+
    '<th style="padding:8px 11px;text-align:left;font-size:10px;color:#fff;text-transform:uppercase">D\u00e9part</th>'+
    '<th style="padding:8px 11px;text-align:center;font-size:10px;color:#fff;text-transform:uppercase">Nuits</th>'+
    '<th style="padding:8px 11px;text-align:center;font-size:10px;color:#fff;text-transform:uppercase">Pers.</th>'+
    '</tr>'+rows+'</table>';
  return shareWrapHtml(body,'Planning '+year+' -- Villa Corsu');
}

// ---- Format texte court pour WhatsApp/SMS ----
function shareTextPlain(year){
  const bk=BOOKINGS
    .filter(b=>b.arrDate.getFullYear()===year||b.depDate.getFullYear()===year)
    .sort((a,b)=>a.arrDate-b.arrDate);
  const fmtD=d=>d.toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'});
  const fmtM=d=>['jan','fev','mar','avr','mai','jun','jul','aou','sep','oct','nov','dec'][d.getMonth()];
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1).toLowerCase();
  let txt='\uD83C\uDFE0 Villa Corsu -- Planning '+year+'\n';
  txt+='================================\n';
  if(!bk.length){ txt+='Aucun s\u00e9jour.'; return txt; }
  let lastMonth=-1;
  bk.forEach(b=>{
    const m=b.arrDate.getMonth();
    if(m!==lastMonth){
      txt+='\n-- '+fmtM(b.arrDate).toUpperCase()+' --\n';
      lastMonth=m;
    }
    const icon=b.isOwner?'\uD83C\uDFE1':'\uD83D\uDC64';
    const dd=fmtD(b.arrDate)+' > '+fmtD(b.depDate);
    const info=b.isOwner?'('+b.nights+'n)'+'  ':cap(b.name)+' ('+b.nights+'n, '+b.vis+'p)';
    txt+=icon+' '+dd+' '+info+'\n';
  });
  return txt.trim();
}

// ---- Send ----
async function shareAgenda(){
  const year=+document.getElementById('share-year').value;
  const status=document.getElementById('share-status');
  const btn=document.getElementById('share-send-btn');
  const icon=document.getElementById('share-send-icon');

  function showStatus(type,msg){
    const colors={ok:'rgba(0,201,167,.12)|rgba(0,201,167,.3)|#00C9A7',err:'rgba(255,107,157,.12)|rgba(255,107,157,.3)|#FF6B9D',inf:'rgba(108,99,255,.12)|rgba(108,99,255,.3)|#a39dff'};
    const[bg,bd,col]=colors[type].split('|');
    status.style.cssText='display:block;background:'+bg+';border:0.5px solid '+bd+';border-radius:9px;padding:10px 13px;font-size:13px;color:'+col+';margin-bottom:1rem';
    status.textContent=msg;
  }

  // ---- WhatsApp ----
  if(shareMode==='whatsapp'){
    const tel=document.getElementById('share-tel').value.trim().replace(/\s/g,'');
    try{const s=JSON.parse(localStorage.getItem(SHARE_EMAIL_KEY)||'{}');s.tel=tel;localStorage.setItem(SHARE_EMAIL_KEY,JSON.stringify(s));}catch(e){}
    const txt=encodeURIComponent(shareTextPlain(year));
    const url=tel ? 'https://wa.me/'+tel.replace('+','')+'?text='+txt : 'https://wa.me/?text='+txt;
    window.open(url,'_blank');
    showStatus('ok','\u2705 WhatsApp ouvert avec le planning '+year);
    return;
  }

  // ---- SMS ----
  if(shareMode==='sms'){
    const tel=document.getElementById('share-tel').value.trim();
    try{const s=JSON.parse(localStorage.getItem(SHARE_EMAIL_KEY)||'{}');s.tel=tel;localStorage.setItem(SHARE_EMAIL_KEY,JSON.stringify(s));}catch(e){}
    const txt=encodeURIComponent(shareTextPlain(year));
    const url='sms:'+(tel||'')+';?&body='+txt;
    window.open(url,'_self');
    showStatus('ok','\u2705 SMS pr\u00e9par\u00e9 avec le planning '+year);
    return;
  }

  // ---- Email ----
  const dest=document.getElementById('share-email').value.trim();
  if(!dest){
    showStatus('err',"\u274c Renseignez l'email de l'employ\u00e9e de maison");
    document.getElementById('share-email').focus();
    return;
  }
  try{
    const saved=JSON.parse(localStorage.getItem(SHARE_EMAIL_KEY)||'{}');
    saved.staff=dest;
    localStorage.setItem(SHARE_EMAIL_KEY,JSON.stringify(saved));
    const hint=document.getElementById('share-email-hint');
    hint.style.display='block';
    setTimeout(()=>hint.style.display='none',1500);
  }catch(e){}

  btn.disabled=true; icon.style.animation='spin 0.8s linear infinite';
  showStatus('inf','\u23f3 G\u00e9n\u00e9ration et envoi du planning '+year+'\u2026');

  try{
    let t=0;
    while(typeof emailjs==='undefined'&&t++<30) await new Promise(r=>setTimeout(r,100));
    emailjs.init(EJS_PUBLIC_KEY);
    const html=shareAgendaHtml(year);
    const kb=(html.length/1024).toFixed(1);
    await emailjs.send(EJS_SERVICE_ID, EJS_TEMPLATE_ID,{
      to_email: dest,
      subject:  'Planning '+year+' -- Villa Corsu',
      message_html: html,
    });
    showStatus('ok','\u2705 Planning '+year+' envoy\u00e9 \u00e0 '+dest+' ('+kb+'KB)');
    btn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Envoy\u00e9 !';
    setTimeout(()=>{ closeShareModal(); btn.innerHTML='<svg id="share-send-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Envoyer'; },2500);
  }catch(e){
    showStatus('err','\u274c Erreur : '+(e.text||e.message||String(e)));
    console.error('[share]',e);
  }finally{
    btn.disabled=false; icon&&(icon.style.animation='');
  }
}

// Close on Escape key
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') document.getElementById('share-overlay').style.display='none';
});
