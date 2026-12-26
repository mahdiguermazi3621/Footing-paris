// français | anglais | espagnol | chinois | arabe | allemand
const TEXTES = `🔎 Changer de ville|🔎 Change city|🔎 Cambiar ciudad|🔎 切换城市|🔎 تغيير المدينة|🔎 Stadt wechseln
Chargement des lieux…|Loading places…|Cargando lugares…|正在加载地点…|جارٍ تحميل الأماكن…|Orte werden geladen…
Peu de lieux connus ici.|Few known places here.|Pocos lugares conocidos aquí.|此处已知地点较少。|أماكن معروفة قليلة هنا.|Hier sind wenige Orte bekannt.
Lieux indisponibles. Réessayez plus tard.|Places unavailable. Try later.|Lugares no disponibles. Intente más tarde.|地点暂不可用，请稍后再试。|الأماكن غير متاحة، حاول لاحقًا.|Orte nicht verfügbar. Später erneut.
Ville introuvable.|City not found.|Ciudad no encontrada.|未找到城市。|المدينة غير موجودة.|Stadt nicht gefunden.
Recherche indisponible.|Search unavailable.|Búsqueda no disponible.|搜索不可用。|البحث غير متاح.|Suche nicht verfügbar.
🎲 Surprends-moi (5 km)|🎲 Surprise me (5 km)|🎲 Sorpréndeme (5 km)|🎲 给我惊喜（5公里）|🎲 فاجئني (5 كم)|🎲 Überrasch mich (5 km)
🏛️ Monuments|🏛️ Monuments|🏛️ Monumentos|🏛️ 名胜|🏛️ المعالم|🏛️ Denkmäler
🌊 Au bord de la Seine|🌊 Along the Seine|🌊 A orillas del Sena|🌊 塞纳河畔|🌊 على ضفاف السين|🌊 An der Seine
🌳 Parcs au calme|🌳 Quiet parks|🌳 Parques tranquilos|🌳 宁静公园|🌳 حدائق هادئة|🌳 Ruhige Parks
Le Louvre fut une forteresse avant de devenir un musée.|The Louvre was a fortress before becoming a museum.|El Louvre fue una fortaleza antes de ser museo.|卢浮宫在成为博物馆前是一座要塞。|كان اللوفر حصنًا قبل أن يصبح متحفًا.|Der Louvre war erst Festung, dann Museum.
Malgré son nom, le Pont Neuf est le plus ancien pont de Paris encore debout.|Despite its name, Pont Neuf is the oldest standing bridge in Paris.|Pese a su nombre, el Pont Neuf es el puente más antiguo de París en pie.|新桥虽名“新”，却是巴黎现存最古老的桥。|رغم اسمه، «الجسر الجديد» أقدم جسر قائم في باريس.|Trotz ihres Namens ist die Pont Neuf die älteste erhaltene Brücke von Paris.
Le jardin du Luxembourg a été créé pour Marie de Médicis au XVIIe siècle.|The Luxembourg Gardens were created for Marie de Medici in the 17th century.|El jardín de Luxemburgo se creó para María de Médici en el siglo XVII.|卢森堡公园建于17世纪，为玛丽·德·美第奇而造。|أُنشئت حديقة لوكسمبورغ لماري دي ميديشي في القرن 17.|Der Jardin du Luxembourg entstand im 17. Jahrhundert für Maria de’ Medici.
Photo : Wikipédia (crédits en touchant l’image)|Photo: Wikipedia (tap for credits)|Foto: Wikipedia (toque para créditos)|图片：维基百科（点按查看来源）|الصورة: ويكيبيديا (المس للمصدر)|Foto: Wikipedia (Antippen für Nachweis)
C’est parti !|Let’s go!|¡Vamos!|出发！|هيا بنا!|Los geht’s!
Kilomètre |Kilometre |Kilómetro |公里 |الكيلومتر |Kilometer 
Voix pendant la course|Voice during run|Voz durante la carrera|跑步语音播报|الصوت أثناء الجري|Sprachansagen beim Lauf
Thème automatique|Auto theme|Tema automático|自动主题|مظهر تلقائي|Design automatisch
Thème clair|Light theme|Tema claro|浅色主题|مظهر فاتح|Helles Design
Thème sombre|Dark theme|Tema oscuro|深色主题|مظهر داكن|Dunkles Design
Mes badges|My badges|Mis insignias|我的徽章|أوسمتي|Meine Abzeichen
Première sortie|First run|Primera salida|首次跑步|أول جولة|Erster Lauf
5 km d’un coup|5 km in one go|5 km de una vez|一次跑5公里|5 كم دفعة واحدة|5 km am Stück
25 km au total|25 km total|25 km en total|累计25公里|25 كم إجمالًا|25 km insgesamt
3 semaines de suite|3 weeks in a row|3 semanas seguidas|连续3周|3 أسابيع متتالية|3 Wochen in Folge
10 monuments découverts|10 landmarks found|10 monumentos descubiertos|发现10处名胜|10 معالم مكتشفة|10 Denkmäler entdeckt
Monuments découverts : |Landmarks found: |Monumentos descubiertos: |已发现名胜：|المعالم المكتشفة: |Entdeckte Denkmäler: 
📷 Prendre une photo|📷 Take a photo|📷 Hacer una foto|📷 拍照|📷 التقط صورة|📷 Foto aufnehmen
Partager ma photo|Share my photo|Compartir mi foto|分享照片|شارك صورتي|Mein Foto teilen
Photo illisible.|Cannot read photo.|No se puede leer la foto.|无法读取照片。|تعذرت قراءة الصورة.|Foto nicht lesbar.
Partage impossible sur ce navigateur.|Sharing not supported here.|No se puede compartir aquí.|此浏览器无法分享。|المشاركة غير ممكنة في هذا المتصفح.|Teilen hier nicht möglich.
▶ Démarrer la course|▶ Start run|▶ Empezar carrera|▶ 开始跑步|▶ ابدأ الجري|▶ Lauf starten
▶ Reprendre|▶ Resume|▶ Reanudar|▶ 继续|▶ استئناف|▶ Fortsetzen
⏸ Pause|⏸ Pause|⏸ Pausa|⏸ 暂停|⏸ إيقاف مؤقت|⏸ Pause
■ Terminer|■ Finish|■ Terminar|■ 结束|■ إنهاء|■ Beenden
⚠️ Vous avez quitté le circuit.|⚠️ You left the route.|⚠️ Se ha salido de la ruta.|⚠️ 您已偏离路线。|⚠️ لقد خرجت عن المسار.|⚠️ Du hast die Strecke verlassen.
Mes sorties|My runs|Mis salidas|我的跑步记录|جولاتي|Meine Läufe
Objectif de la semaine (km)|Weekly goal (km)|Objetivo semanal (km)|每周目标（公里）|هدف الأسبوع (كم)|Wochenziel (km)
Cette semaine : |This week: |Esta semana: |本周：|هذا الأسبوع: |Diese Woche: 
Poids (kg), pour les calories|Weight (kg), for calories|Peso (kg), para calorías|体重（公斤），用于计算热量|الوزن (كغ) لحساب السعرات|Gewicht (kg), für Kalorien
Les calories sont une estimation.|Calories are an estimate.|Las calorías son una estimación.|热量为估算值。|السعرات تقديرية.|Kalorien sind eine Schätzung.
Départ : adresse, monument, station…|Start: address, landmark, station…|Salida: dirección, monumento, estación…|起点：地址、景点、车站…|الانطلاق: عنوان، معلم، محطة…|Start: Adresse, Sehenswürdigkeit, Station…
Afficher ou réduire le panneau|Show or hide panel|Mostrar u ocultar panel|显示或收起面板|إظهار أو إخفاء اللوحة|Leiste ein-/ausblenden
Distance la plus proche|Closest distance|Distancia más cercana|距离最接近|أقرب مسافة|Passendste Distanz
Le plus plat|Flattest|El más llano|最平坦|الأكثر استواءً|Am flachsten
Le plus touristique|Most sightseeing|El más turístico|观光最多|الأكثر سياحة|Am meisten Sehenswertes
Distance (km)|Distance (km)|Distancia (km)|距离（公里）|المسافة (كم)|Distanz (km)
Durée (min)|Time (min)|Duración (min)|时间（分钟）|المدة (دقيقة)|Dauer (min)
Trouver mes circuits|Find my routes|Buscar mis rutas|查找路线|ابحث عن مساراتي|Strecken finden
Suivre ma position|Track my position|Seguir mi posición|跟踪我的位置|تتبع موقعي|Position verfolgen
Arrêter le suivi|Stop tracking|Detener seguimiento|停止跟踪|إيقاف التتبع|Verfolgung beenden
Suivi arrêté.|Tracking stopped.|Seguimiento detenido.|已停止跟踪。|توقف التتبع.|Verfolgung beendet.
Aucun circuit n’est garanti sûr.|No route is guaranteed to be safe.|Ninguna ruta se garantiza segura.|不保证任何路线安全。|لا يوجد مسار مضمون الأمان.|Keine Strecke ist garantiert sicher.
⭐ Favori|⭐ Save|⭐ Favorito|⭐ 收藏|⭐ مفضلة|⭐ Favorit
💧 Eau, WC|💧 Water, WC|💧 Agua, WC|💧 水、厕所|💧 ماء، مراحيض|💧 Wasser, WC
🌤️ Météo|🌤️ Weather|🌤️ Tiempo|🌤️ 天气|🌤️ الطقس|🌤️ Wetter
Signaler un problème sur la carte|Report a problem on the map|Señalar un problema en el mapa|在地图上报告问题|أبلغ عن مشكلة على الخريطة|Problem auf der Karte melden
Les signalements restent sur ce téléphone. Utilisez « Partager » pour les envoyer.|Reports stay on this phone. Use “Share” to send them.|Los avisos quedan en este teléfono. Use «Compartir» para enviarlos.|报告仅保存在本机。请用“分享”发送。|تبقى البلاغات في هذا الهاتف. استخدم «مشاركة» لإرسالها.|Meldungen bleiben auf diesem Handy. Zum Senden „Teilen“ nutzen.
Signalements|Reports|Avisos|问题报告|البلاغات|Meldungen
Aucun favori.|No favorites.|Sin favoritos.|暂无收藏。|لا توجد مفضلة.|Keine Favoriten.
Favoris|Favorites|Favoritos|收藏夹|المفضلة|Favoriten
Réglages|Settings|Ajustes|设置|الإعدادات|Einstellungen
Courir|Run|Correr|跑步|الجري|Laufen
Clé OpenRouteService|OpenRouteService key|Clave de OpenRouteService|OpenRouteService 密钥|مفتاح OpenRouteService|OpenRouteService-Schlüssel
Mémoriser la clé sur ce téléphone (à éviter sur un appareil partagé)|Remember key on this phone (not on shared devices)|Guardar la clave en este teléfono (no en equipos compartidos)|在本机记住密钥（共用设备勿选）|احفظ المفتاح في هذا الهاتف (ليس على جهاز مشترك)|Schlüssel speichern (nicht auf geteilten Geräten)
Allure (min/km)|Pace (min/km)|Ritmo (min/km)|配速（分钟/公里）|الوتيرة (دقيقة/كم)|Tempo (min/km)
Confidentialité et aide|Privacy and help|Privacidad y ayuda|隐私与帮助|الخصوصية والمساعدة|Datenschutz und Hilfe
Le départ tapé ou votre position est envoyé à OpenRouteService (HeiGIT). La carte vient d’OpenStreetMap. L’eau et les toilettes sont demandées à Overpass et la météo à Open-Meteo, avec des points du circuit. Le suivi de position n’est pas enregistré.|Your typed start or position is sent to OpenRouteService (HeiGIT). Map data: OpenStreetMap, served by OpenFreeMap. Route points are sent to Overpass (water, toilets) and Open-Meteo (weather). Tracking is not recorded.|La salida escrita o su posición se envía a OpenRouteService (HeiGIT). Mapa: OpenStreetMap vía OpenFreeMap. Puntos de la ruta van a Overpass (agua, aseos) y Open-Meteo (tiempo). El seguimiento no se guarda.|输入的起点或您的位置会发送给 OpenRouteService（HeiGIT）。地图来自 OpenStreetMap（由 OpenFreeMap 提供）。路线点会发送给 Overpass（饮水、厕所）和 Open-Meteo（天气）。位置跟踪不会保存。|تُرسل نقطة الانطلاق أو موقعك إلى OpenRouteService (HeiGIT). الخريطة من OpenStreetMap عبر OpenFreeMap. تُرسل نقاط المسار إلى Overpass (الماء والمراحيض) وOpen-Meteo (الطقس). لا يُحفظ التتبع.|Eingegebener Start oder Position gehen an OpenRouteService (HeiGIT). Karte: OpenStreetMap über OpenFreeMap. Streckenpunkte gehen an Overpass (Wasser, WC) und Open-Meteo (Wetter). Die Verfolgung wird nicht gespeichert.
Gardez l’écran allumé pendant le suivi. L’éclairage, la fréquentation et les horaires des parcs ne sont pas vérifiés.|Keep the screen on while tracking. Lighting, crowds and park hours are not checked.|Mantenga la pantalla encendida. No se verifican alumbrado, afluencia ni horarios de parques.|跟踪时请保持屏幕常亮。照明、人流和公园开放时间未经核实。|أبقِ الشاشة مضاءة أثناء التتبع. الإنارة والازدحام ومواعيد الحدائق غير مُتحقق منها.|Bildschirm eingeschaltet lassen. Beleuchtung, Andrang und Parkzeiten sind nicht geprüft.
Choisissez votre départ.|Choose your start.|Elija su salida.|选择起点。|اختر نقطة الانطلاق.|Wähle deinen Start.
Indiquez une distance ou une durée.|Enter a distance or time.|Indique distancia o duración.|输入距离或时间。|حدد المسافة أو المدة.|Gib Distanz oder Dauer an.
Comparez trois boucles et partez courir.|Compare three loops and go.|Compare tres circuitos y a correr.|比较三条环线，开跑。|قارن ثلاث حلقات وانطلق.|Vergleiche drei Runden und lauf los.
Commencer|Start|Empezar|开始|ابدأ|Los geht’s
Remplissez la clé, la valeur et l’allure.|Fill in key, value and pace.|Complete clave, valor y ritmo.|请填写密钥、数值和配速。|أدخل المفتاح والقيمة والوتيرة.|Schlüssel, Wert und Tempo ausfüllen.
Calcul des boucles…|Calculating loops…|Calculando rutas…|正在计算路线…|جارٍ حساب المسارات…|Strecken werden berechnet…
Touchez un circuit pour le voir.|Tap a route to view it.|Toque una ruta para verla.|点按路线查看。|المس مسارًا لعرضه.|Strecke antippen.
Saisissez d’abord votre clé pour voir les suggestions.|Enter your key first.|Introduzca primero su clave.|请先输入密钥。|أدخل المفتاح أولًا.|Zuerst Schlüssel eingeben.
Saisissez une adresse ou utilisez votre position.|Enter an address or use your position.|Escriba una dirección o use su posición.|请输入地址或使用定位。|أدخل عنوانًا أو استخدم موقعك.|Adresse eingeben oder Position nutzen.
Départ choisi.|Start selected.|Salida elegida.|已选起点。|تم اختيار الانطلاق.|Start gewählt.
Recherche de votre position…|Locating you…|Buscando su posición…|正在定位…|جارٍ تحديد موقعك…|Position wird gesucht…
Position trouvée.|Position found.|Posición encontrada.|已定位。|تم تحديد الموقع.|Position gefunden.
Position refusée ou introuvable.|Position denied or unavailable.|Posición denegada o no disponible.|定位被拒绝或不可用。|تعذر تحديد الموقع.|Position verweigert oder nicht verfügbar.
Recommandé|Recommended|Recomendada|推荐|موصى به|Empfohlen
Circuit |Route |Ruta |路线 |المسار |Strecke 
Montée : |Climb: |Subida: |爬升：|الصعود: |Anstieg: 
Près de : |Near: |Cerca de: |途经：|بالقرب من: |In der Nähe: 
Voir : |View: |Ver: |查看：|عرض: |Ansehen: 
Supprimer|Delete|Eliminar|删除|حذف|Löschen
Partager|Share|Compartir|分享|مشاركة|Teilen
Nom du circuit|Route name|Nombre de la ruta|路线名称|اسم المسار|Streckenname
Ajouté aux favoris.|Added to favorites.|Añadida a favoritos.|已收藏。|أُضيف إلى المفضلة.|Zu Favoriten hinzugefügt.
Touchez l’endroit du problème sur la carte.|Tap the problem spot on the map.|Toque el lugar del problema.|请在地图上点按问题位置。|المس موقع المشكلة على الخريطة.|Problemstelle auf der Karte antippen.
Quel est le problème ? (travaux, passage désagréable…)|What is the problem? (works, unpleasant spot…)|¿Cuál es el problema? (obras, tramo molesto…)|是什么问题？（施工、路段不佳…）|ما المشكلة؟ (أشغال، ممر مزعج…)|Was ist das Problem? (Baustelle, unangenehme Stelle…)`;
const LANGUES = ['fr','en','es','zh','ar','de'];
let langue = navigator.language.slice(0,2);
try { langue = localStorage.getItem('langue') || langue; } catch (e) {}
if (!LANGUES.includes(langue)) langue = 'fr';
const table = TEXTES.split('\n').map(l => l.split('|')).sort((a,b) => b[0].length - a[0].length);
function tr(texte) {
  const i = LANGUES.indexOf(langue);
  return i ? table.reduce((t, l) => t.split(l[0]).join(l[i]), texte) : texte;
}
function traduire(n) {
  if (n.nodeType === 3) {
    if (n.nodeValue !== n.sortie) n.source = n.nodeValue;
    const s = tr(n.source);
    n.sortie = s;
    if (n.nodeValue !== s) n.nodeValue = s;
  } else if (n.nodeType === 1 && n.tagName !== 'SCRIPT') {
    if (n.placeholder) { n.source = n.source || n.placeholder; n.placeholder = tr(n.source); }
    n.childNodes.forEach(traduire);
  }
}
const alerte = window.alert.bind(window), question = window.prompt.bind(window);
window.alert = t => alerte(tr(t));
window.prompt = (t, d) => question(tr(t), d);
document.querySelectorAll('.langue').forEach(s => {
  s.value = langue;
  s.onchange = () => {
    langue = s.value;
    try { localStorage.setItem('langue', langue); } catch (e) {}
    appliquer();
  };
});
function appliquer() {
  document.documentElement.lang = langue;
  document.documentElement.dir = langue === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('.langue').forEach(s => s.value = langue);
  traduire(document.body);
}
new MutationObserver(m => m.forEach(x => x.type === 'characterData' ? traduire(x.target) : x.addedNodes.forEach(traduire)))
  .observe(document.body, {subtree:true, childList:true, characterData:true});
appliquer();
