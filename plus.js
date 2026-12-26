let graine = 0, etatVoix = {};
const voixLangue = {fr:'fr-FR', en:'en-US', es:'es-ES', zh:'zh-CN', ar:'ar-SA', de:'de-DE'};
function dire(t) {
  if (!$('voix').checked || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(tr(t));
  u.lang = voixLangue[langue];
  speechSynthesis.speak(u);
}
const MONUMENTS = [...LIEUX.slice(0,5), ['Place de la Concorde',48.8656,2.3212], ['Invalides',48.8566,2.3126], ['Arc de Triomphe',48.8738,2.295], ['Panthéon',48.8462,2.3461], ['Opéra Garnier',48.872,2.3316], ['Sacré-Cœur',48.8867,2.3431], ['Grand Palais',48.8661,2.3125], ['Musée d’Orsay',48.86,2.3266], ['Place de la Bastille',48.8532,2.3692]];

$('surprise').onclick = () => {
  const partir = (pos, note) => {
    position = pos;
    graine = Math.floor(Math.random()*80);
    $('mode').value = 'km'; $('valeur').value = 5; marquer('5');
    $('adresse').value = note;
    $('go').click();
  };
  const ailleurs = () => {
    const m = MONUMENTS[Math.floor(Math.random()*MONUMENTS.length)] || [ville.nom, ville.lat, ville.lon];
    partir([m[2], m[1]], m[0]);
  };
  // la position réelle est utilisée partout dans le monde
  navigator.geolocation.getCurrentPosition(q => partir([q.coords.longitude, q.coords.latitude], '📍'), ailleurs);
};

// voix, monuments découverts et tracé de la course
$('lancer').addEventListener('click', () => {
  if (course && course.debut && !course.trace) { course.trace = []; etatVoix = {km:0}; dire('C’est parti !'); }
});
setInterval(() => {
  if (!course || !course.debut || !course.trace) return;
  const km = Math.floor(course.m/1000);
  if (km > etatVoix.km) { etatVoix.km = km; dire('Kilomètre ' + km + '. ' + duree(temps()).replace(':', ' min ')); }
  if (course.loin && !etatVoix.loin) dire('⚠️ Vous avez quitté le circuit.');
  etatVoix.loin = course.loin;
  const r = course.repere;
  if (r && course.trace[course.trace.length-1] !== r.ici) {
    course.trace.push(r.ici);
    const vus = new Set(lire('decouverts'));
    MONUMENTS.forEach(m => { if (carte.distance(r.ici, [m[1], m[2]]) < 150) vus.add(m[0]); });
    ecrire('decouverts', [...vus]);
  }
}, 2000);

// carte à partager
$('finir').addEventListener('click', () => {
  const pts = course.trace || [], km = course.m/1000, t = temps();
  if (pts.length < 2) return;
  const c = document.createElement('canvas'), x = c.getContext('2d');
  c.width = 1080; c.height = 1350;
  x.fillStyle = '#002654'; x.fillRect(0,0,1080,1350);
  const xy = pts.map(p => carte.options.crs.project(p));
  const xs = xy.map(p => p.x), ys = xy.map(p => p.y), x0 = Math.min(...xs), y1 = Math.max(...ys);
  const k = 900 / Math.max(Math.max(...xs)-x0, y1-Math.min(...ys), 1);
  x.strokeStyle = '#fff'; x.lineWidth = 14; x.lineJoin = x.lineCap = 'round';
  x.beginPath(); xy.forEach(p => x.lineTo(90 + (p.x-x0)*k, 180 + (y1-p.y)*k)); x.stroke();
  x.fillStyle = '#fff'; x.font = 'bold 64px sans-serif'; x.fillText('Footing Monde', 90, 110);
  x.fillText(km.toFixed(2) + ' km · ' + duree(t), 90, 1200);
  x.fillStyle = '#ce1126'; x.fillRect(90, 1240, 200, 12);
  c.toBlob(b => {
    photo = new File([b], 'footing-monde.png', {type:'image/png'});
    $('apercu').src = URL.createObjectURL(b);
    $('apercu').hidden = $('envoyer').hidden = false;
  });
}, true);

function badges() {
  const s = lire('sorties'), semaine = d => Math.floor((d/86400000 + 3)/7);
  const actives = new Set(s.map(v => semaine(v.quand - new Date(v.quand).getTimezoneOffset()*60000)));
  let n = semaine(Date.now()), serie = 0;
  if (!actives.has(n)) n--;
  while (actives.has(n--)) serie++;
  const vus = lire('decouverts').length;
  $('badges').textContent = '';
  [['Première sortie', s.length > 0], ['5 km d’un coup', s.some(v => v.m >= 5000)], ['25 km au total', s.reduce((a,v) => a+v.m, 0) >= 25000], ['3 semaines de suite', serie >= 3], ['10 monuments découverts', vus >= 10]].forEach(([nom, ok]) => {
    const p = document.createElement('div');
    p.textContent = (ok ? '🏅 ' : '🔒 ') + nom;
    $('badges').append(p);
  });
  const p = document.createElement('p');
  p.textContent = 'Monuments découverts : ' + vus + ' / ' + MONUMENTS.length;
  $('badges').append(p);
}
document.querySelector('[data-page="favpage"]').addEventListener('click', badges);

function theme(v) { document.documentElement.dataset.theme = v; }
try { $('theme').value = localStorage.getItem('theme') || 'auto'; } catch (e) {}
theme($('theme').value);
$('theme').onchange = () => {
  theme($('theme').value);
  try { localStorage.setItem('theme', $('theme').value); } catch (e) {}
};
badges();
