let ville = {nom:'Paris', lat:48.8566, lon:2.3522}, endroits = [];
try { ville = JSON.parse(localStorage.getItem('ville')) || ville; } catch (e) {}

async function chargerLieux() {
  const demandee = ville;
  endroits = []; LIEUX.length = 0; MONUMENTS.length = 0;
  $('recit').textContent = 'Chargement des lieux…';
  $('image').hidden = true;
  try {
    const q = '[out:json][timeout:25];(nwr[tourism~"^(attraction|museum)$"][wikipedia](around:5000,P);nwr[historic~"^(monument|memorial|castle|archaeological_site)$"][wikipedia](around:5000,P);nwr[leisure~"^(park|garden)$"][name](around:5000,P););out center 150;';
    const d = await appel('https://overpass-api.de/api/interpreter', {method:'POST', body:new URLSearchParams({data:q.replaceAll('P', demandee.lat + ',' + demandee.lon)})});
    if (demandee !== ville) return;
    endroits = d.elements.filter(e => e.tags.name).map(e => ({
      nom:e.tags['name:' + langue] || e.tags.name,
      lat:e.center ? e.center.lat : e.lat, lon:e.center ? e.center.lon : e.lon,
      parc:/^(park|garden)$/.test(e.tags.leisure), wiki:e.tags.wikipedia
    })).sort((a,b) => carte.distance([a.lat,a.lon],[ville.lat,ville.lon]) - carte.distance([b.lat,b.lon],[ville.lat,ville.lon]));
    endroits.forEach(p => { LIEUX.push([p.nom, p.lat, p.lon]); if (!p.parc) MONUMENTS.push([p.nom, p.lat, p.lon]); });
    $('recit').textContent = endroits.length ? '' : 'Peu de lieux connus ici.';
  } catch (e) { $('recit').textContent = 'Lieux indisponibles. Réessayez plus tard.'; }
}

function choisirVille(v) {
  ville = v; position = null;
  try { localStorage.setItem('ville', JSON.stringify(v)); } catch (e) {}
  $('ville').value = v.nom;
  $('villes').textContent = '';
  $('adresse').value = '';
  carte.setView([v.lat, v.lon], 13);
  chargerLieux();
}

$('chercher').onclick = async () => {
  const nom = $('ville').value.trim();
  if (nom.length < 2) return;
  $('villes').textContent = '';
  try {
    const d = await appel('https://geocoding-api.open-meteo.com/v1/search?count=5&language=' + langue + '&name=' + encodeURIComponent(nom));
    if (!d.results) { $('villes').textContent = 'Ville introuvable.'; return; }
    d.results.forEach(r => bouton($('villes'), [r.name, r.admin1, r.country].filter(Boolean).join(', '), () => choisirVille({nom:r.name, lat:r.latitude, lon:r.longitude})));
  } catch (e) { $('villes').textContent = 'Recherche indisponible.'; }
};

async function parcours(parc) {
  const cle = $('cle').value.trim();
  if (!cle) return aller('reglages');
  const depuis = position || [ville.lon, ville.lat];
  const ici = [depuis[1], depuis[0]];
  const choix = [];
  endroits.filter(p => p.parc === parc)
    .sort((a,b) => carte.distance(ici,[a.lat,a.lon]) - carte.distance(ici,[b.lat,b.lon]))
    .forEach(p => { if (choix.length < 3 && choix.every(c => carte.distance([c.lat,c.lon],[p.lat,p.lon]) > 400)) choix.push(p); });
  if (!choix.length) { $('msg').textContent = 'Peu de lieux connus ici.'; return; }
  const angle = p => Math.atan2(p.lat - ici[0], p.lon - ici[1]);
  choix.sort((a,b) => angle(a) - angle(b));
  $('msg').textContent = 'Calcul des boucles…';
  try {
    const d = await appel(API + '/openrouteservice/v2/directions/foot-walking/geojson', {method:'POST', headers:{Authorization:cle, 'Content-Type':'application/json'}, body:JSON.stringify({coordinates:[depuis, ...choix.map(p => [p.lon, p.lat]), depuis], elevation:true})});
    const f = d.features[0], km = f.properties.summary.distance/1000;
    montrer({points:f.geometry.coordinates, km});
    $('msg').textContent = km.toFixed(1) + ' km · ' + choix.map(p => p.nom).join(', ');
    raconter(choix.find(p => p.wiki));
  } catch (e) { $('msg').textContent = e.message; }
}

async function raconter(p) {
  $('recit').textContent = ''; $('image').hidden = true;
  if (!p) return;
  const [code, ...titre] = p.wiki.split(':');
  if (!/^[a-z-]+$/.test(code)) return;
  try {
    const w = await appel('https://' + code + '.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(titre.join(':')));
    $('recit').textContent = p.nom + ' : ' + w.extract.slice(0,220) + '… (Wikipédia)';
    if (w.thumbnail) {
      $('image').hidden = false;
      $('image').href = w.content_urls.mobile.page;
      $('image').firstElementChild.src = w.thumbnail.source;
    }
  } catch (e) {}
}

$('themes').textContent = '';
bouton($('themes'), '🏛️ Monuments', () => parcours(false));
bouton($('themes'), '🌳 Parcs au calme', () => parcours(true));
$('ville').value = ville.nom;
carte.setView([ville.lat, ville.lon], 13);
chargerLieux();
