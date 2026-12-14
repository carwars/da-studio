
const $=id=>document.getElementById(id);
const modules=[
['programme','Programme','da-programme-studio','Créer des séances avec l’atlas 3D','exercices','M3 9v6m3-9v12m12-12v12m3-9v6M6 12h12'],
['exercices','Exercices','da-exercises-studio','Explorer les mouvements par muscle','programme','M10 17a7 7 0 1 1 0-14 7 7 0 0 1 0 14m5-2 6 6'],
['nutrition','Nutrition','da-nutrition-studio','Composer les repas et ajuster les apports','programme','M4 3v6q4 5 8 0V3M8 3v18M20 3q-5 2-4 11h4m0-11v18'],
['sparring','Sparring Partner','sparring-partner-studio','Préparer une affiche de rendez-vous','programme','M4 5h16v16H4ZM8 3v4m8-4v4M4 10h16m-12 5h4'],
['suivi','Daily Tracker','da-daily-tracker','Saisir le ressenti et l’activité du jour','bilan','M2 12h5l3-8 4 16 3-8h5'],
['bilan','Bilan','da-bilan-studio','Analyser la semaine et rédiger le bilan','suivi','M4 3v17h17M8 16v-4m5 4V6m5 10V9'],
['bio','Bio Studio','DA-Bio-Studio','Comparer les relevés biologiques','bilan','M8 3h8m-6 0v7L4 20h16l-6-10V3M8 14h8'],
['anatomie','Anatomie musculaire','da-studio/anatomie','Explorer les neuf planches de DA Learning','exercices','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'],
['croissance','Croissance musculaire','da-croissance-musculaire','Comprendre l’hypertrophie','exercices','M3 18l7-7 4 4 7-10m-7 0h7v7'],
['gras','Perte de gras','da-perte-de-gras','Explorer les mécanismes énergétiques','nutrition','M12 2C7 9 5 11 5 15a7 7 0 0 0 14 0C19 11 16 8 12 2Z'],
['complements','Compléments','da-learn-studio-complements','Découvrir les huit fiches pédagogiques','nutrition','M5 19q-4-4 0-8l6-6q4-4 8 0t0 8l-6 6q-4 4-8 0ZM8 8l8 8'],
['evolution','DA Evolution','da-evolution','Relever les défis du jeu pédagogique','exercices','M3 17l2-10h14l2 10-5-3H8l-5 3ZM7 10h4m-2-2v4m6-2h1'],
['experience','Experience Studio','da-experience-studio','Parcourir les ressources DA','suivi','M12 2l9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10']
];
const find=id=>modules.find(m=>m[0]===id), frames=new Map();
let active,order=[],timer;
function icon(m){return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+m[5]+'"/></svg>'}
function card(m){return '<a class="card" href="#'+m[0]+'">'+icon(m)+'<div><strong>'+m[1]+'</strong><span>'+m[3]+'</span></div><i aria-hidden="true">→</i></a>'}
$('groups').innerHTML=[['Planifier',0,4],['Suivre et analyser',4,7],['Apprendre et explorer',7,13]].map(([label,a,b])=>'<h2>'+label+'</h2><div class="grid">'+modules.slice(a,b).map(card).join('')+'</div>').join('');
$('today').textContent=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
function launch(){
 $('intro').hidden=true;document.querySelector('header').inert=false;document.querySelector('main').inert=false;
 if(active) $('current').focus({preventScroll:true})
}
document.querySelector('header').inert=true;document.querySelector('main').inert=true;

const introTimer=setTimeout(launch,matchMedia('(prefers-reduced-motion: reduce)').matches?0:1700);
$('skip').onclick=()=>{clearTimeout(introTimer);launch()};
function search(){
 const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 $('results').innerHTML=modules.filter(m=>norm(m.slice(0,4).join(' ')).includes(norm($('query').value.trim()))).map(m=>'<a href="#'+m[0]+'" '+(active===m[0]?'aria-current="page"':'')+'>'+icon(m)+m[1]+'<span>'+(frames.has(m[0])?'Déjà ouvert':m[3])+'</span></a>').join('')||'<p role="status">Aucun module trouvé.</p>'
}
$('directory').onclick=()=>{$('query').value='';search();$('menu').showModal()};
$('closeMenu').onclick=()=>$('menu').close();$('query').oninput=search;
$('results').onclick=e=>{if(e.target.closest('a'))$('menu').close()};
function route(){
 if($('menu').open)$('menu').close();
 const m=find(location.hash.slice(1));active=m?.[0];clearTimeout(timer);
 $('loading').hidden=true;$('home').hidden=!!m;$('work').hidden=!m;
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+(active||'accueil'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 for(const [id,f] of frames)f.hidden=id!==active;
 document.title=(m?m[1]:'Accueil')+' · DA Studio';
 if(!m){
 if(order.length){$('recent').hidden=false;$('openList').innerHTML=order.slice(0,3).map(id=>card(find(id))).join('');$('welcome').textContent='Reprends là où tu en étais.';$('resume').textContent='Reprendre · '+find(order[0])[1]+' →';$('resume').href='#'+order[0]}
 $('home').scrollTop=0;if($('intro').hidden) $('home').focus({preventScroll:true});return}
 order=[active,...order.filter(k=>k!==active)];
 const url='https://carwars.github.io/'+m[2]+'/';
 $('current').textContent=m[1];$('current').focus();$('related').href='#'+m[4];$('related').textContent=find(m[4])[1]+' →';$('external').href=url;
 let f=frames.get(active);
 if(!f){
 f=document.createElement('iframe');f.title=m[1];f.allow='clipboard-write; fullscreen';f.src=url;
 frames.set(active,f);
 f.onload=()=>{
 f.dataset.ready='true';
 if(active===m[0]){$('loading').hidden=true;clearTimeout(timer)}
 try{const doc=f.contentDocument;
 if(['exercices','suivi'].includes(m[0]))doc?.getElementById('skip')?.click();
 if(doc?.title.includes('Page not found')){$('loading').textContent='Module indisponible. Essaie le lien externe.';$('loading').hidden=active!==m[0]}
 }catch{}
 };
 $('panes').prepend(f)
 }
 if(!f.dataset.ready){
 $('loading').hidden=false;$('loading').textContent='Ouverture de '+m[1]+'…';
 timer=setTimeout(()=>{$('loading').textContent='Chargement prolongé. Tu peux ouvrir le module séparément.'},11000)
 }
}
window.addEventListener('hashchange',route);route();
