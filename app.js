// Sahel Metro station list in route order. Coordinates are map reference points; verify against SNCFT data before using for live navigation.
// Stations without verified coordinates stay null and are omitted from station-to-station routing.
window.WASEL_STATIONS = [
 ["sousse-bab-jedid","Sousse Bab Jedid","سوسة باب جديد",[35.822915,10.641502]],
 ["sousse-mohamed-v","Sousse Mohamed V","سوسة محمد الخامس",[35.816283,10.643353]],
 ["sousse-south","Sousse South","سوسة الجنوبية",[35.807800,10.648000]],
 ["sousse-iz","Sousse Industrial Zone","المنطقة الصناعية بسوسة",[35.782100,10.668603]],
 ["sahline","Sahline","الساحلين",[35.757459,10.717157]],
 ["sahline-sebkha","Sahline Sebkha","الساحلين السبخة",[35.757526,10.716716]],
 ["hotels-monastir","Hotels Monastir","نزل المنستير",[35.766600,10.792000]],
 ["skanes-airport","Skanes-Monastir Airport","مطار المنستير",[35.762506,10.754418]],
 ["la-faculte","La Faculté","الكلية",[35.764765,10.805752]],
 ["monastir","Gare Habib Bourguiba Monastir","محطة المنستير",[35.77089,10.8264]],
 ["monastir-iz","Monastir Industrial Zone","المنطقة الصناعية بالمنستير",[35.739702,10.820343]],
 ["khniss-bembla","Khniss - Bembla","خنيس - بمبلة",[35.708942,10.812524]],
 ["ksiba-bennane","Ksiba Bennane","قصيبة بنان",[35.680159,10.842025]],
 ["bouhjar","Bouhjar","بوحجر",[35.669121,10.863790]],
 ["lamta","Lamta","لمطة",[35.675331,10.880937]],
 ["sayada","Sayada","صيادة",[35.668275,10.891321]],
 ["ksar-hellal-iz","Ksar Hellal Industrial Zone","المنطقة الصناعية بقصر هلال",[35.651743,10.898657]],
 ["ksar-hellal","Ksar Hellal","قصر هلال",[35.644390,10.889140]],
 ["moknine-gribaa","Moknine Gribaa","المكنين القريبعة",[35.637914,10.906993]],
 ["moknine","Moknine","المكنين",[35.628257,10.900133]],
 ["moknine-iz","Moknine Industrial Zone","المنطقة الصناعية بالمكنين",[35.630791,10.931515]],
 ["teboulba-iz","Téboulba Industrial Zone","المنطقة الصناعية بتبلبة",[35.633655,10.943505]],
 ["teboulba","Téboulba","طبلبة",[35.641790,10.965837]],
 ["bekalta","Bekalta","بقالطة",[35.617295,10.989134]],
 ["baghdadi","Baghdadi","البغدادي",[35.569537,11.018390]],
 ["mahdia-tz","Mahdia Tourist Zone","المنطقة السياحية بالمهدية",[35.536856,11.027430]],
 ["sidi-messaoud","Sidi Messaoud Simes","سيدي مسعود",[35.522941,11.030318]],
 ["borj-arif","Borj Arif","برج عريف",[35.506158,11.030322]],
 ["mahdia-ezzahra","Mahdia Ezzahra","المهدية الزهراء",[35.500022,11.048247]],
 ["mahdia","Gare Mahdia","محطة المهدية",[35.500833,11.064544]]
].map(([id,name,ar,coords])=>({id,name,ar,coords}));
// Tunisia > Governorate > City > Neighborhood(area) > Station. Governorate list = the 24 official governorates.
// "place" rows: [stationId, governorateId, city, area]. Only Sahel Metro stations are placed so far; Baghdadi is left out until its governorate is verified.
window.WASEL_GEO={govs:[["ariana","Ariana","أريانة"],["beja","Béja","باجة"],["ben-arous","Ben Arous","بن عروس"],["bizerte","Bizerte","بنزرت"],["gabes","Gabès","قابس"],["gafsa","Gafsa","قفصة"],["jendouba","Jendouba","جندوبة"],["kairouan","Kairouan","القيروان"],["kasserine","Kasserine","القصرين"],["kebili","Kébili","قبلي"],["kef","Le Kef","الكاف"],["mahdia","Mahdia","المهدية"],["manouba","Manouba","منوبة"],["medenine","Médenine","مدنين"],["monastir","Monastir","المنستير"],["nabeul","Nabeul","نابل"],["sfax","Sfax","صفاقس"],["sidi-bouzid","Sidi Bouzid","سيدي بوزيد"],["siliana","Siliana","سليانة"],["sousse","Sousse","سوسة"],["tataouine","Tataouine","تطاوين"],["tozeur","Tozeur","توزر"],["tunis","Tunis","تونس"],["zaghouan","Zaghouan","زغوان"]],
place:[["sousse-bab-jedid","sousse","Sousse","Bab Jedid"],["sousse-mohamed-v","sousse","Sousse","Mohamed V"],["sousse-south","sousse","Sousse","Sousse South"],["sousse-iz","sousse","Sousse","Industrial Zone"],
["sahline","monastir","Sahline","Centre"],["sahline-sebkha","monastir","Sahline","Sebkha"],
["hotels-monastir","monastir","Monastir","Hotels Zone"],["skanes-airport","monastir","Monastir","Skanes Airport"],["la-faculte","monastir","Monastir","La Faculté"],["monastir","monastir","Monastir","Centre"],["monastir-iz","monastir","Monastir","Industrial Zone"],
["khniss-bembla","monastir","Khniss - Bembla","Centre"],["ksiba-bennane","monastir","Ksiba Bennane","Centre"],["bouhjar","monastir","Bouhjar","Centre"],["lamta","monastir","Lamta","Centre"],["sayada","monastir","Sayada","Centre"],
["ksar-hellal-iz","monastir","Ksar Hellal","Industrial Zone"],["ksar-hellal","monastir","Ksar Hellal","Centre"],
["moknine-gribaa","monastir","Moknine","Gribaa"],["moknine","monastir","Moknine","Centre"],["moknine-iz","monastir","Moknine","Industrial Zone"],
["teboulba-iz","monastir","Téboulba","Industrial Zone"],["teboulba","monastir","Téboulba","Centre"],["bekalta","monastir","Bekalta","Centre"],
["mahdia-tz","mahdia","Mahdia","Tourist Zone"],["sidi-messaoud","mahdia","Mahdia","Sidi Messaoud Simes"],["borj-arif","mahdia","Mahdia","Borj Arif"],["mahdia-ezzahra","mahdia","Mahdia","Ezzahra"],["mahdia","mahdia","Mahdia","Centre"]]};
// MOCK / DEMO DATA ONLY: illustrative availability, NOT verified. Replace with PHP/MySQL API.
window.WASEL_MOCK={notice:{en:"Prototype: schedules and fares are not available yet.",fr:"Prototype : horaires et tarifs pas encore disponibles.",ar:"نموذج أولي: الجداول والتعريفات غير متوفرة بعد."},
demo:{trains:["tunis","ariana","ben-arous","manouba","bizerte","beja","jendouba","sousse","sfax","gabes","gafsa"],
louages:["ariana","beja","ben-arous","bizerte","gabes","gafsa","jendouba","kairouan","kasserine","kebili","kef","mahdia","manouba","medenine","monastir","nabeul","sfax","sidi-bouzid","siliana","sousse","tataouine","tozeur","tunis","zaghouan"],
buses:["tunis","ariana","ben-arous","manouba","sousse","sfax","monastir","mahdia","nabeul","bizerte"],
regional:["nabeul","zaghouan","kairouan","medenine","tataouine","tozeur","kebili"]}};
window.I18N = {
en:{home:"Home",routes:"Routes",stations:"Stations",about:"About",title:"Your journey across Tunisia, made simple.",sub:"اكتشف أسهل طريقة للتنقّل في تونس.",from:"From",to:"To",date:"Date",search:"Search route",pick:"Select a station",swap:"Swap stations",map:"The Sahel Metro, mapped",mapnote:"Only stations with verified coordinates are plotted. Dashed line is a straight link, not the real track.",popular:"Popular stations",f1:"Find your route",f1d:"Choose where you start and where you end.",f2:"Explore stations",f2d:"Browse every stop on the Sahel Metro.",f3:"Check schedules",f3d:"Official timetables, coming soon.",f4:"Plan your journey",f4d:"Everything in one place.",empty:"No stations match your search.",same:"Departure and destination must be different.",missing:"Choose both a departure and a destination.",loading:"Searching…",result:"Stops on the line between",stops:"stops",nomap:"Map location pending verification",view:"View on map",pending:"Schedules: not available yet. Use the official SNCFT timetable.",maperr:"The map could not load. Check your connection and reload.",about_t:"About Nwaslek.tn",about_d:"Nwaslek.tn helps people in Tunisia find their way by public transport. Version 1 covers the Sahel Metro (Sousse, Monastir, Mahdia).",line:"Sahel Metro"},
fr:{home:"Accueil",routes:"Trajets",stations:"Stations",about:"À propos",title:"Vos trajets en Tunisie, simplifiés.",sub:"اكتشف أسهل طريقة للتنقّل في تونس.",from:"Départ",to:"Arrivée",date:"Date",search:"Rechercher",pick:"Choisir une station",swap:"Inverser",map:"Le Métro du Sahel en carte",mapnote:"Seules les stations aux coordonnées vérifiées sont affichées. Le trait pointillé est un lien direct, pas le tracé réel.",popular:"Stations populaires",f1:"Trouvez votre trajet",f1d:"Choisissez votre départ et votre arrivée.",f2:"Explorez les stations",f2d:"Parcourez chaque arrêt du Métro du Sahel.",f3:"Consultez les horaires",f3d:"Horaires officiels bientôt disponibles.",f4:"Planifiez votre voyage",f4d:"Tout au même endroit.",empty:"Aucune station ne correspond.",same:"Le départ et l'arrivée doivent être différents.",missing:"Choisissez un départ et une arrivée.",loading:"Recherche…",result:"Arrêts sur la ligne entre",stops:"arrêts",nomap:"Position sur la carte en cours de vérification",view:"Voir sur la carte",pending:"Horaires : pas encore disponibles. Consultez l'horaire officiel de la SNCFT.",maperr:"La carte n'a pas pu se charger. Vérifiez votre connexion.",about_t:"À propos de Nwaslek.tn",about_d:"Nwaslek.tn aide à se déplacer en transport public en Tunisie. La version 1 couvre le Métro du Sahel (Sousse, Monastir, Mahdia).",line:"Métro du Sahel"},
ar:{home:"الرئيسية",routes:"الرحلات",stations:"المحطات",about:"حول",title:"رحلتك عبر تونس، أبسط من أي وقت.",sub:"اكتشف أسهل طريقة للتنقّل في تونس.",from:"من",to:"إلى",date:"التاريخ",search:"ابحث عن الرحلة",pick:"اختر محطة",swap:"تبديل",map:"مترو الساحل على الخريطة",mapnote:"تظهر فقط المحطات ذات الإحداثيات الموثّقة. الخط المتقطع رابط مباشر وليس المسار الفعلي.",popular:"المحطات الشائعة",f1:"اعثر على رحلتك",f1d:"اختر نقطة الانطلاق والوصول.",f2:"استكشف المحطات",f2d:"تصفّح كل محطات مترو الساحل.",f3:"تحقق من الجداول",f3d:"الجداول الرسمية قريبًا.",f4:"خطّط لرحلتك",f4d:"كل شيء في مكان واحد.",empty:"لا توجد محطات مطابقة.",same:"يجب أن تختلف محطة الانطلاق عن الوصول.",missing:"اختر محطة الانطلاق والوصول.",loading:"جارٍ البحث…",result:"محطات الخط بين",stops:"محطات",nomap:"الموقع على الخريطة قيد التحقق",view:"عرض على الخريطة",pending:"الجداول غير متوفرة بعد. راجع الجدول الرسمي للشركة الوطنية للسكك الحديدية.",maperr:"تعذّر تحميل الخريطة. تحقق من اتصالك.",about_t:"حول نواصلك",about_d:"يساعد نواصلك الناس على التنقل بالنقل العمومي. الإصدار الأول يغطي مترو الساحل (سوسة، المنستير، المهدية).",line:"مترو الساحل"}};
Object.assign(I18N.en,{nExplore:"Explore Regions",nTransport:"Transportation",dGov:"Departure governorate",dCity:"Departure city or area",aGov:"Destination governorate",aCity:"Destination city or area",ty:"Transport type",allTy:"All types",selGov:"Select governorate",anyCity:"All cities",exT:"Explore by governorate",exD:"Pick a governorate, then drill down to cities, neighborhoods and stations.",trT:"Explore by transportation type",trD:"Services are independent of places: pick a mode to see where it runs.",tunisia:"Tunisia",cities:"Cities and towns",areas:"Neighborhoods",sts:"Stations",transHere:"Transport in this governorate",asDep:"Set as departure",asDest:"Set as destination",verified:"Verified data",demo:"Demo data",none:"No data yet",demoNote:"Demo data: illustrative only, not real services.",noLoc:"No verified locations for this governorate yet.",metro:"Metro",trains:"Trains",louages:"Louages",buses:"Public buses",regional:"Regional transport",svcMetro:"Sahel Metro",svcMetroD:"Electric suburban line between Sousse Bab Jedid and Mahdia, with a spur to Monastir. Operated by SNCFT.",stationsN:"stations",r_stops:"stops",r_none:"No routes found for these filters. Try another transport type or destination.",r_demo:"demo connection",sched:"Schedules coming soon.",mapbtn:"Show on map",coordsPending:"Map location pending verification",unplaced:"Open the explorer"});
Object.assign(I18N.fr,{nExplore:"Explorer les régions",nTransport:"Transports",dGov:"Gouvernorat de départ",dCity:"Ville ou quartier de départ",aGov:"Gouvernorat d'arrivée",aCity:"Ville ou quartier d'arrivée",ty:"Type de transport",allTy:"Tous les types",selGov:"Choisir un gouvernorat",anyCity:"Toutes les villes",exT:"Explorer par gouvernorat",exD:"Choisissez un gouvernorat, puis descendez vers villes, quartiers et stations.",trT:"Explorer par type de transport",trD:"Les services sont indépendants des lieux : choisissez un mode pour voir où il circule.",tunisia:"Tunisie",cities:"Villes",areas:"Quartiers",sts:"Stations",transHere:"Transports dans ce gouvernorat",asDep:"Définir comme départ",asDest:"Définir comme arrivée",verified:"Données vérifiées",demo:"Données démo",none:"Pas encore de données",demoNote:"Données démo : à titre illustratif, services fictifs.",noLoc:"Aucun lieu vérifié pour ce gouvernorat pour l'instant.",metro:"Métro",trains:"Trains",louages:"Louages",buses:"Bus publics",regional:"Transport régional",svcMetro:"Métro du Sahel",svcMetroD:"Ligne de banlieue électrique entre Sousse Bab Jedid et Mahdia, avec une antenne vers Monastir. Exploitée par la SNCFT.",stationsN:"stations",r_stops:"arrêts",r_none:"Aucun trajet trouvé. Essayez un autre type de transport ou une autre destination.",r_demo:"liaison démo",sched:"Horaires bientôt disponibles.",mapbtn:"Voir sur la carte",coordsPending:"Position sur la carte en cours de vérification",unplaced:"Ouvrir l'explorateur"});
Object.assign(I18N.ar,{nExplore:"استكشف الولايات",nTransport:"وسائل النقل",dGov:"ولاية الانطلاق",dCity:"مدينة أو حي الانطلاق",aGov:"ولاية الوصول",aCity:"مدينة أو حي الوصول",ty:"نوع النقل",allTy:"كل الأنواع",selGov:"اختر ولاية",anyCity:"كل المدن",exT:"استكشف حسب الولاية",exD:"اختر ولاية ثم تنقّل بين المدن والأحياء والمحطات.",trT:"استكشف حسب نوع النقل",trD:"الخدمات مستقلة عن الأماكن: اختر وسيلة لترى أين تعمل.",tunisia:"تونس",cities:"المدن",areas:"الأحياء",sts:"المحطات",transHere:"النقل في هذه الولاية",asDep:"تعيين كنقطة انطلاق",asDest:"تعيين كوجهة",verified:"بيانات موثّقة",demo:"بيانات تجريبية",none:"لا توجد بيانات بعد",demoNote:"بيانات تجريبية: للتوضيح فقط وليست خدمات حقيقية.",noLoc:"لا توجد مواقع موثّقة لهذه الولاية بعد.",metro:"المترو",trains:"القطارات",louages:"اللواجات",buses:"الحافلات العمومية",regional:"النقل الجهوي",svcMetro:"مترو الساحل",svcMetroD:"خط ضواحٍ كهربائي بين سوسة باب جديد والمهدية مع فرع إلى المنستير، تشغّله الشركة الوطنية للسكك الحديدية.",stationsN:"محطة",r_stops:"محطات",r_none:"لا توجد رحلات بهذه المعايير. جرّب نوع نقل أو وجهة أخرى.",r_demo:"ربط تجريبي",sched:"الجداول قريبًا.",mapbtn:"عرض على الخريطة",coordsPending:"الموقع على الخريطة قيد التحقق",unplaced:"افتح المستكشف"});

Object.assign(I18N.en,{near:"Nearest station",reload:"Fit stations on Google Maps",stationsReady:"Google Maps ready · {n} stations",googleKeyMissing:"Add a Google Maps API key to config.local.js.",googleLoadError:"Google Maps could not load. Check the API key, billing and internet connection.",nearFail:"Could not get your location.",km:"km"});
Object.assign(I18N.fr,{near:"Nearest station",reload:"Fit stations on Google Maps",stationsReady:"Google Maps ready · {n} stations",googleKeyMissing:"Add a Google Maps API key to config.local.js.",googleLoadError:"Google Maps could not load. Check the API key, billing and internet connection.",nearFail:"Could not get your location.",km:"km"});
Object.assign(I18N.ar,{near:"Nearest station",reload:"Fit stations on Google Maps",stationsReady:"Google Maps ready · {n} stations",googleKeyMissing:"Add a Google Maps API key to config.local.js.",googleLoadError:"Google Maps could not load. Check the API key, billing and internet connection.",nearFail:"Could not get your location.",km:"km"});
Object.assign(I18N.en,{dStation:"Departure station",aStation:"Destination station",stationPlaces:"Nearby city and area"});
Object.assign(I18N.fr,{dStation:"Station de départ",aStation:"Station d'arrivée",stationPlaces:"Ville et quartier proches"});
Object.assign(I18N.ar,{dStation:"محطة الانطلاق",aStation:"محطة الوصول",stationPlaces:"المدينة والحي القريب"});
Object.assign(I18N.en,{tripTitle:"Plan a metro trip",tripHint:"Pick where you start and finish.",fromStation:"From station",toStation:"To station",planTrip:"Show route",tripSummary:"{distance} · about {duration} · {stops} stops",showStops:"Show {n} stops",mapStart:"Set as departure",mapEnd:"Set as destination",tripNoRoute:"No metro route connects these stations.",tripSelected:"Station selected: {name}"});
Object.assign(I18N.fr,{tripTitle:"Planifier un trajet métro",tripHint:"Choisissez votre départ et votre arrivée.",fromStation:"Station de départ",toStation:"Station d'arrivée",planTrip:"Afficher le trajet",tripSummary:"{distance} · environ {duration} · {stops} arrêts",showStops:"Afficher les {n} arrêts",mapStart:"Départ",mapEnd:"Arrivée",tripNoRoute:"Aucun trajet métro entre ces stations.",tripSelected:"Station sélectionnée : {name}"});
Object.assign(I18N.ar,{tripTitle:"خطّط رحلة بالمترو",tripHint:"اختر محطة الانطلاق والوصول.",fromStation:"محطة الانطلاق",toStation:"محطة الوصول",planTrip:"أظهر المسار",tripSummary:"{distance} · حوالي {duration} · {stops} محطة",showStops:"عرض المحطات الـ{n}",mapStart:"عيّن كنقطة انطلاق",mapEnd:"عيّن كوجهة",tripNoRoute:"لا يوجد مسار مترو بين هاتين المحطتين.",tripSelected:"تم اختيار المحطة: {name}"});
Object.assign(I18N.en,{mapnote:"Station pins and the connecting line are approximate and schematic. Check official SNCFT information before travelling."});
Object.assign(I18N.fr,{mapnote:"Les stations et le tracé sont indicatifs. Vérifiez les informations officielles de la SNCFT avant le voyage."});
Object.assign(I18N.ar,{mapnote:"مواقع المحطات والخط تقريبيّة وتوضيحيّة؛ تأكّد من معلومات الشركة الوطنية للسكك الحديدية قبل السفر."});
Object.assign(I18N.en,{simPlay:"Play animation",simPause:"Pause",simReplay:"Replay",simReady:"",simAt:"Stop {n}/{total} · {name}",simDone:"Finished · {name}",simNote:"Approximate route and time; not live tracking or an official timetable."});
Object.assign(I18N.fr,{simPlay:"Lancer l'animation",simPause:"Pause",simReplay:"Rejouer",simReady:"",simAt:"Arrêt {n}/{total} · {name}",simDone:"Terminé · {name}",simNote:"Trajet et durée approximatifs ; pas de suivi en direct ni d'horaire officiel."});
Object.assign(I18N.ar,{simPlay:"شغّل الحركة",simPause:"إيقاف",simReplay:"أعد الحركة",simReady:"",simAt:"محطة {n}/{total} · {name}",simDone:"انتهت · {name}",simNote:"المسار والمدة تقريبيان؛ لا يوجد تتبّع مباشر أو توقيت رسمي."});
// Google Maps Platform key; restrict the key by HTTP referrer.
// Add a valid key in config.local.js to load Google Maps.
window.WASEL_CONFIG=window.WASEL_CONFIG||{googleMapsKey:""};
(()=>{
const S=WASEL_STATIONS,GEO=WASEL_GEO,M=WASEL_MOCK,$=s=>document.querySelector(s);
const LS=(()=>{try{localStorage.getItem("x");return localStorage}catch(e){return{}}})();
const govs=GEO.govs.map(([id,name,ar])=>({id,name,ar})),P=GEO.place.map(([sid,g,c,a])=>({sid,g,c,a})),TY=["metro","trains","louages","buses","regional"];
let fresh=true;setTimeout(()=>fresh=false,1500);let lang=LS.lang||"en",ex={g:null,c:null,a:null,s:null},tt="metro";
const T=k=>I18N[lang][k]||k,st=id=>S.find(s=>s.id===id),gv=id=>govs.find(g=>g.id===id),pl=id=>P.find(p=>p.sid===id);
const nm=s=>lang==="ar"?s.ar:s.name,gn=g=>lang==="ar"?g.ar:g.name;
const IC={metro:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l2-4M15 21l-2-4"/>',trains:'<rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 11h16M12 3v8M8 21l2-4M16 21l-2-4"/>',louages:'<path d="M3 15l2-6h14l2 6v3H3zM7 18v2M17 18v2"/>',buses:'<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M7 21v-3M17 21v-3"/>',regional:'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 000-6h-4a3 3 0 010-6h6"/>'};
const ic=t=>`<svg class="ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[t]}</svg>`;
const status=(t,g)=>t==="metro"?(P.some(p=>p.g===g)?"verified":"none"):(M.demo[t].includes(g)?"demo":"none");
const badge=s=>`<span class="tag ${s==="verified"?"ok":s==="demo"?"warn":""}">${T(s)}</span>`;
const cities=g=>[...new Set(P.filter(p=>p.g===g).map(p=>p.c))],areas=(g,c)=>[...new Set(P.filter(p=>p.g===g&&p.c===c).map(p=>p.a))];
const inArea=(g,c,a)=>P.filter(p=>p.g===g&&p.c===c&&p.a===a).map(p=>p.sid);
const chips=(a,k)=>`<div class="chips">${a.map(v=>`<button class="chip" data-k="${k}" data-v="${v[0]}">${v[1]}</button>`).join("")}</div>`;
const rows=g=>`<div class="rows">${TY.map(t=>`<div class="row">${ic(t)}<span>${T(t)}</span>${badge(status(t,g))}</div>`).join("")}</div>`;
// ---- geometry and route path
const LINE=S.map(s=>s.id).filter(i=>i!=="monastir"); // Monastir terminus is a spur off La Faculté
function path(a,b){let pre=[],post=[];if(a==="monastir"){a="la-faculte";pre=["monastir"]}if(b==="monastir"){b="la-faculte";post=["monastir"]}
 const i=LINE.indexOf(a),j=LINE.indexOf(b),m=i<=j?LINE.slice(i,j+1):LINE.slice(j,i+1).reverse();return[...pre,...m,...post].filter((x,k,r)=>x!==r[k-1])}
const hav=(a,b)=>{const r=Math.PI/180,x=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
const cps=ids=>ids.map(i=>st(i).coords).filter(Boolean);
const dist=ids=>{const p=cps(ids);let d=0;for(let i=1;i<p.length;i++)d+=hav(p[i-1],p[i]);return p.length>1?d.toFixed(1):""};
let rl,tm,simFrame,activeRoute=[],routeStartMarker,routeEndMarker,simIds=[],simPoints=[],simSegments=[],simTotal=0,simDuration=0,simElapsed=0,simStartedAt=0,simPaused=true,simMotionPaused=false,simCurrentStop=-1;
function removeMapItem(item){if(!item)return;if(typeof item.setMap==="function")item.setMap(null);else if(typeof item.remove==="function")item.remove()}
function syncSimulationText(){const done=simDuration>0&&simElapsed>=simDuration,id=simIds[simCurrentStop];$("#tripSimToggle").textContent=T(!simPaused?"simPause":done?"simReplay":"simPlay");$("#tripSimStatus").textContent=id?T("simAt").replace("{n}",simCurrentStop+1).replace("{total}",simIds.length).replace("{name}",nm(st(id))):done?T("simDone").replace("{name}",nm(st(simIds[simIds.length-1]))):T("simReady")}
function resetSimulationUI(){if(!$("#tripSimToggle"))return;$("#tripSimProgress").style.width="0%";$("#tripSimProgressBar").setAttribute("aria-valuenow","0");document.querySelectorAll("#tripStopsList li").forEach(li=>li.classList.remove("is-current"));syncSimulationText()}
function setSimulationStop(index){if(index===simCurrentStop)return;simCurrentStop=index;const id=simIds[index];document.querySelectorAll("#tripStopsList li").forEach(li=>li.classList.toggle("is-current",li.dataset.routeStop===id));refreshStationMarkers();if(id)$("#tripSimStatus").textContent=T("simAt").replace("{n}",index+1).replace("{total}",simIds.length).replace("{name}",nm(st(id)))}
function updateTrainPosition(pos){if(!tm)return;tm.setPosition(LL(pos))}
function animateSimulation(now){if(!tm||simTotal<=0)return;simElapsed=Math.min(simDuration,now-simStartedAt);const f=Math.min(1,simElapsed/simDuration);let d=f*simTotal,i=0;while(i<simSegments.length-1&&d>simSegments[i]){d-=simSegments[i];i++}const u=simSegments[i]?Math.min(1,d/simSegments[i]):1,A=simPoints[i],B=simPoints[i+1]||A;updateTrainPosition([A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u]);setSimulationStop(f>=1?simIds.length-1:Math.min(simIds.length-1,i+(u>=.5?1:0)));$("#tripSimProgress").style.width=`${Math.round(f*100)}%`;$("#tripSimProgressBar").setAttribute("aria-valuenow",String(Math.round(f*100)));
 if(f<1)simFrame=requestAnimationFrame(animateSimulation);else{simPaused=true;$("#tripSimToggle").textContent=T("simReplay");$("#tripSimStatus").textContent=T("simDone").replace("{name}",nm(st(simIds[simIds.length-1])))}}
function startSimulation(){if(!tm||!simDuration)return;if(simElapsed>=simDuration){simElapsed=0;setSimulationStop(-1);updateTrainPosition(simPoints[0]);setSimulationStop(0);$("#tripSimProgress").style.width="0%";$("#tripSimProgressBar").setAttribute("aria-valuenow","0")}
 if(document.documentElement.dataset.motion==="off"){simPaused=true;$("#tripSimToggle").textContent=T("simPlay");return}
 cancelAnimationFrame(simFrame);simPaused=false;simMotionPaused=false;simStartedAt=performance.now()-simElapsed;$("#tripSimToggle").textContent=T("simPause");simFrame=requestAnimationFrame(animateSimulation)}
function toggleSimulation(){if(!tm)return;if(!simPaused){simPaused=true;simMotionPaused=false;cancelAnimationFrame(simFrame);$("#tripSimToggle").textContent=T("simPlay");return}startSimulation()}
function drawRoute(ids){const routeIds=ids.filter(id=>st(id)&&st(id).coords),p=cps(routeIds);if(p.length<2)return;$("#map-s").scrollIntoView({behavior:"smooth"});cancelAnimationFrame(simFrame);removeMapItem(rl);removeMapItem(tm);removeMapItem(routeStartMarker);removeMapItem(routeEndMarker);rl=tm=routeStartMarker=routeEndMarker=null;simIds=routeIds;simPoints=p;simSegments=[];simTotal=p.slice(1).reduce((sum,x,i)=>{const d=hav(p[i],x);simSegments.push(d);return sum+d},0);simDuration=Math.max(8000,Math.min(16000,simTotal*260));simElapsed=0;simPaused=true;simMotionPaused=false;simCurrentStop=-1;
 if(gmap){rl=new google.maps.Polyline({path:p.map(LL),map:gmap,strokeColor:"#67a9ff",strokeWeight:7,strokeOpacity:.95,zIndex:5});routeStartMarker=new google.maps.Marker({position:LL(p[0]),map:gmap,label:{text:"A",color:"#fff"},title:nm(st(routeIds[0]))});routeEndMarker=new google.maps.Marker({position:LL(p[p.length-1]),map:gmap,label:{text:"B",color:"#fff"},title:nm(st(routeIds[routeIds.length-1]))});tm=new google.maps.Marker({position:LL(p[0]),map:gmap,zIndex:1000,icon:metroIcon(),title:"Sahel Metro"});const b=new google.maps.LatLngBounds();p.forEach(x=>b.extend(LL(x)));gmap.fitBounds(b,60)}
 if(!tm)return;resetSimulationUI();setSimulationStop(0);if(document.documentElement.dataset.motion!=="off")startSimulation()}
const placeLabel=id=>{const p=pl(id);return p?`${p.c} · ${p.a}`:""};
const setStat=(k,n,t)=>{$("#mapstat").textContent=T(k).replace("{n}",n).replace("{t}",t)};
function refreshGoogleMap(){fillTripStations();const pts=S.filter(s=>s.coords).map(s=>LL(s.coords));if(gmap){setStat("stationsReady",pts.length);buildMarkers();if(activeRoute.length>1)drawRoute(activeRoute);else if(pts.length){const b=new google.maps.LatLngBounds();pts.forEach(p=>b.extend(p));gmap.fitBounds(b,50)}}renderEx()}
// ---- route search
function fillCity(side){const g=$("#"+side+"g").value;let h=`<option value="">${T("anyCity")}</option>`;
 cities(g).forEach(c=>{h+=`<option value="${c}">${c}</option>`;areas(g,c).forEach(a=>h+=`<option value="${c}|${a}">${c} › ${a}</option>`)});$("#"+side+"c").innerHTML=h}
function fillModeOptions(){
 $("#fcWrap").hidden=false;$("#tcWrap").hidden=false;
 $("#dfLabel").textContent=T("dGov");$("#dtLabel").textContent=T("aGov");
 return true}
function fillSelects(){["f","t"].forEach(s=>{const g=$("#"+s+"g"),old=[g.value,$("#"+s+"c").value];
 g.innerHTML=`<option value="">${T("selGov")}</option>`+govs.map(x=>`<option value="${x.id}">${gn(x)}</option>`).join("");g.value=old[0];fillCity(s);$("#"+s+"c").value=old[1]});
 const o=$("#ty").value;$("#ty").innerHTML=`<option value="">${T("allTy")}</option>`+TY.map(t=>`<option value="${t}">${T(t)}</option>`).join("");$("#ty").value=o||"metro";fillModeOptions()}
const pt=s=>{const[c,a]=$("#"+s+"c").value.split("|");return{g:$("#"+s+"g").value,c,a}};
const stationsFor=p=>P.filter(x=>x.g===p.g&&(!p.c||x.c===p.c)&&(!p.a||x.a===p.a)).map(x=>x.sid);
function fillTripStations(){["tripFrom","tripTo"].forEach(id=>{const el=$("#"+id),old=el.value;el.innerHTML=`<option value="">${T("pick")}</option>`+S.filter(s=>s.coords).map(s=>`<option value="${s.id}">${nm(s)}${placeLabel(s.id)?" — "+placeLabel(s.id):""}</option>`).join("");el.value=old})}
function clearRoute(){cancelAnimationFrame(simFrame);[rl,tm,routeStartMarker,routeEndMarker].forEach(removeMapItem);rl=tm=routeStartMarker=routeEndMarker=null;simIds=[];simPoints=[];simSegments=[];simTotal=simDuration=simElapsed=0;simPaused=true;simMotionPaused=false;simCurrentStop=-1;activeRoute=[];refreshStationMarkers();resetSimulationUI()}
function setTripStation(side,id){const el=side==="f"?$("#tripFrom"):$("#tripTo");if(!st(id)||!st(id).coords)return;el.value=id;$("#tripStatus").textContent=T("tripSelected").replace("{name}",nm(st(id)));if($("#tripFrom").value&&$("#tripTo").value)planTrip()}
function updateTripSummary(ids){const km=Number(dist(ids)),minutes=Math.ceil(km*60/35+(ids.length-1)*2),duration=minutes>=60?`${Math.floor(minutes/60)} ${lang==="ar"?"س":"h"} ${minutes%60} ${lang==="ar"?"د":"min"}`:`${minutes} ${lang==="ar"?"د":"min"}`;$("#tripSummary").textContent=T("tripSummary").replace("{distance}",`${km.toFixed(1)} ${T("km")}`).replace("{duration}",duration).replace("{stops}",ids.length);$("#tripStopsSummary").textContent=T("showStops").replace("{n}",ids.length)}
function planTrip(){const from=$("#tripFrom").value,to=$("#tripTo").value;if(!from||!to){clearRoute();$("#tripResult").hidden=true;$("#tripStatus").textContent=T("missing");return false}if(from===to){clearRoute();$("#tripResult").hidden=true;$("#tripStatus").textContent=T("same");return false}
 const q=path(from,to);if(q.length<2){clearRoute();$("#tripResult").hidden=true;$("#tripStatus").textContent=T("tripNoRoute");return false}
 activeRoute=q;updateTripSummary(q);
 $("#tripStopsList").innerHTML=q.map((id,i)=>`<li data-route-stop="${id}"><button class="trip-stop" type="button" data-trip-stop="${id}"><span class="stop-index">${i+1}</span><span>${nm(st(id))}<small>${placeLabel(id)}</small></span></button></li>`).join("");
 $("#tripStopsDetails").open=false;
 $("#tripResult").hidden=false;$("#tripStatus").textContent="";
 const url=new URL(location.href);url.searchParams.set("from",from);url.searchParams.set("to",to);history.replaceState(null,"",url);
 if(gmap)drawRoute(q);return true}
function focusStation(id){const s=st(id);if(!s||!s.coords)return;if(gmap){gmap.panTo(LL(s.coords));gmap.setZoom(15);if(gmk[id])google.maps.event.trigger(gmk[id],"click")}}
const msg=(h,c="")=>$("#msg").innerHTML=`<div class="panel ${c}" role="status">${h}</div>`;
$("#tripPlan").onclick=planTrip;
$("#tripSimToggle").onclick=toggleSimulation;
$("#tripSwap").onclick=()=>{const from=$("#tripFrom").value,to=$("#tripTo").value;$("#tripFrom").value=to;$("#tripTo").value=from;if(from&&to)planTrip()};
$("#tripStopsList").onclick=e=>{const stop=e.target.closest("[data-trip-stop]");if(stop)focusStation(stop.dataset.tripStop)};
document.addEventListener("click",e=>{const pin=e.target.closest("[data-trip-set]");if(pin)setTripStation(pin.dataset.tripSet,pin.dataset.station)});
["f","t"].forEach(s=>$("#"+s+"g").onchange=()=>fillCity(s));
$("#ty").onchange=()=>{fillSelects();fillModeOptions()};
$("#swap").onclick=()=>{const a=[$("#fg").value,$("#fc").value],b=[$("#tg").value,$("#tc").value];
 $("#fg").value=b[0];fillCity("f");$("#fg").value=b[0];$("#tg").value=a[0];fillCity("t");$("#tg").value=a[0]};
$("#form").onsubmit=e=>{e.preventDefault();const a=pt("f"),b=pt("t"),ty=$("#ty").value;
 if(!a.g||!b.g)return msg(T("missing"),"err");
 if(a.g===b.g&&(a.c||"")===(b.c||"")&&(a.a||"")===(b.a||""))return msg(T("same"),"err");
 $("#msg").innerHTML=`<div class="skel" role="status" aria-label="${T("loading")}"></div>`;
 setTimeout(()=>{const out=[];let rt=null;
  if(!ty||ty==="metro"){const f=stationsFor(a),t=stationsFor(b);let best=null;
   f.forEach(x=>t.forEach(y=>{if(x===y)return;const q=path(x,y);if(!best||q.length<best.q.length)best={x,y,q}}));
   if(best){rt=best.q;const km=dist(best.q);const stops=best.q.map(i=>{const s=st(i),p=pl(i);const place=p?` — ${p.c} › ${p.a}`:"";return `<li class="${s.coords?"loc":""}">${nm(s)}<small class="muted">${place}</small></li>`}).join("");out.push(`<div class="svc">${ic("metro")}<div><strong>${T("svcMetro")}</strong> ${badge("verified")}<br>${nm(st(best.x))} → ${nm(st(best.y))}: ${best.q.length-1} ${T("r_stops")}${km?` · ≈ ${km} ${T("km")}`:""}<ol class="tl">${stops}</ol><small class="muted">${T("sched")}</small></div></div>`)}}
  TY.filter(t=>t!=="metro"&&(!ty||ty===t)).forEach(t=>{if(status(t,a.g)==="demo"&&status(t,b.g)==="demo")out.push(`<div class="svc">${ic(t)}<div><strong>${T(t)}</strong> ${badge("demo")}<br>${gn(gv(a.g))} → ${gn(gv(b.g))} · ${T("r_demo")}</div></div>`)});
  out.length?msg(out.join("")+`<p class="muted">${T("demoNote")}</p>`,"okp"):msg(T("r_none"));if(rt)drawRoute(rt)},500)};
function setPoint(side,sid){const p=pl(sid);if(!p)return;
 $("#"+side+"g").value=p.g;fillCity(side);$("#"+side+"c").value=p.c+"|"+p.a;
 $("#routes").scrollIntoView({behavior:"smooth"})}
// ---- explore by governorate
function renderGovs(){$("#govs").innerHTML=govs.map((g,i)=>{const n=P.filter(p=>p.g===g.id).length;
 return `<button style="--i:${i}" class="card gov ${fresh?"enter":""} ${ex.g===g.id?"sel":""}" data-g="${g.id}"><h3>${gn(g)}</h3><small class="muted">${lang==="ar"?g.name:g.ar}</small>${badge(n?"verified":"none")}</button>`}).join("")}
function renderEx(){renderGovs();const el=$("#xp");if(!ex.g){el.innerHTML="";return}
 const g=gv(ex.g),h=t=>`<h4>${T(t)}</h4>`;
 let cr=`<button data-x="0">${T("tunisia")}</button> › <button data-x="1">${gn(g)}</button>`;
 if(ex.c)cr+=` › <button data-x="2">${ex.c}</button>`;if(ex.a)cr+=` › <button data-x="3">${ex.a}</button>`;if(ex.s)cr+=` › <b>${nm(st(ex.s))}</b>`;
 let b="";
 if(ex.s){const s=st(ex.s);b=`<div class="detail"><h3>${nm(s)}</h3><p class="muted">${lang==="ar"?s.name:s.ar}</p><p>${s.coords?`<span class="tag ok">${s.coords.join(", ")}</span>`:`<span class="tag">${T("coordsPending")}</span>`}</p>${h("transHere")}${rows(ex.g)}<div class="acts"><button class="go" data-act="f">${T("asDep")}</button><button class="go alt" data-act="t">${T("asDest")}</button>${s.coords?`<button class="go alt" data-act="m">${T("mapbtn")}</button>`:""}</div></div>`}
 else if(ex.a)b=h("sts")+chips(inArea(ex.g,ex.c,ex.a).map(i=>[i,nm(st(i))]),"s");
 else if(ex.c)b=h("areas")+chips(areas(ex.g,ex.c).map(a=>[a,a]),"a");
 else b=(cities(ex.g).length?h("cities")+chips(cities(ex.g).map(c=>[c,c]),"c"):`<p class="muted">${T("noLoc")}</p>`)+h("transHere")+rows(ex.g)+`<p class="muted">${T("demoNote")}</p>`;
 el.innerHTML=`<div class="crumbs">${cr}</div>${b}`}
$("#govs").onclick=e=>{const c=e.target.closest("[data-g]");if(!c)return;ex={g:c.dataset.g,c:null,a:null,s:null};renderEx();$("#xp").scrollIntoView({behavior:"smooth",block:"nearest"})};
$("#xp").onclick=e=>{const x=e.target.closest("[data-x]"),k=e.target.closest("[data-k]"),a=e.target.closest("[data-act]");
 if(x){const n=+x.dataset.x;if(!n)ex={g:null};else{if(n<2)ex.c=null;if(n<3)ex.a=null;ex.s=null}renderEx()}
 else if(k){const v=k.dataset.v;if(k.dataset.k==="c"){ex.c=v;const ar=areas(ex.g,v);if(ar.length===1)ex.a=ar[0]}else if(k.dataset.k==="a")ex.a=v;else ex.s=v;renderEx()}
 else if(a){const d=a.dataset.act;if(d==="m")toMap(ex.s);else setPoint(d,ex.s)}};
function openStation(id){const p=pl(id);if(!p)return;ex={g:p.g,c:p.c,a:p.a,s:id};renderEx();$("#explore").scrollIntoView({behavior:"smooth"})}
function toMap(id){const s=st(id);if(!s.coords)return;$("#map-s").scrollIntoView({behavior:"smooth"});if(gmap){gmap.panTo(LL(s.coords));gmap.setZoom(14);google.maps.event.trigger(gmk[id],"click")}}
// ---- explore by transport type
function renderTr(){$("#tt").innerHTML=TY.map((t,i)=>`<button style="--i:${i}" class="card ${fresh?"enter":""} ${t===tt?"sel":""}" data-t="${t}">${ic(t)}<h3>${T(t)}</h3>${badge(t==="metro"?"verified":"demo")}</button>`).join("");
 const placed=S.filter(s=>pl(s.id));
 $("#tp").innerHTML=tt==="metro"?`<div class="svc">${ic("metro")}<div><strong>${T("svcMetro")}</strong> ${badge("verified")}<p>${T("svcMetroD")}</p><p class="muted">${placed.length} ${T("stationsN")}</p></div></div><div class="chips">${placed.map(s=>`<button class="chip" data-s="${s.id}">${nm(s)}</button>`).join("")}</div>`
 :`<p class="notice">${T("demoNote")}</p><div class="chips">${govs.filter(g=>M.demo[tt].includes(g.id)).map(g=>`<button class="chip" data-g="${g.id}">${gn(g)}</button>`).join("")}</div>`}
$("#tt").onclick=e=>{const c=e.target.closest("[data-t]");if(c){tt=c.dataset.t;renderTr()}};
$("#tp").onclick=e=>{const s=e.target.closest("[data-s]"),g=e.target.closest("[data-g]");if(s)openStation(s.dataset.s);else if(g){ex={g:g.dataset.g,c:null,a:null,s:null};renderEx();$("#explore").scrollIntoView({behavior:"smooth"})}};
// ---- map
let gmap,gmk={},gi;const GK=(window.WASEL_CONFIG||{}).googleMapsKey,LL=c=>({lat:c[0],lng:c[1]});
const markerSvg=(body,size)=>({url:`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${body}</svg>`)}`,scaledSize:new google.maps.Size(size,size),anchor:new google.maps.Point(size/2,size/2)});
const stationIcon=color=>markerSvg(`<circle cx="16" cy="16" r="11.5" fill="#fff" stroke="#183447" stroke-width="2"/><circle cx="16" cy="16" r="7" fill="${color}"/><circle cx="16" cy="16" r="2" fill="#fff"/>`,32);
const metroIcon=()=>markerSvg('<circle cx="22" cy="22" r="20" fill="#102b3b" stroke="#fff" stroke-width="2"/><circle cx="22" cy="22" r="16.5" fill="none" stroke="#73b9d4" stroke-width="1.5"/><path d="M15 11h14a3 3 0 0 1 3 3v12a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V14a3 3 0 0 1 3-3Z" fill="#f7fbff"/><path d="M14 19h16v7H14z" fill="#63a9c7"/><path d="M17 29l-2 3m12-3 2 3" stroke="#f0b83d" stroke-width="2" stroke-linecap="round"/><circle cx="17.5" cy="28" r="1" fill="#183447"/><circle cx="26.5" cy="28" r="1" fill="#183447"/>',44);
function refreshStationMarkers(){const route=new Set(simIds),current=simIds[simCurrentStop];S.forEach(s=>{if(gmap&&gmk[s.id])gmk[s.id].setIcon(stationIcon(s.id===current?"#e0a526":route.has(s.id)?"#67a9ff":"#4A6A85"))})}const GOOGLE_DARK_STYLES=[
 {elementType:"geometry",stylers:[{color:"#202b38"}]},
 {elementType:"labels.text.fill",stylers:[{color:"#d5deea"}]},
 {elementType:"labels.text.stroke",stylers:[{color:"#202b38"}]},
 {featureType:"administrative",elementType:"geometry.stroke",stylers:[{color:"#465668"}]},
 {featureType:"landscape.natural",elementType:"geometry",stylers:[{color:"#263746"}]},
 {featureType:"poi",elementType:"geometry",stylers:[{color:"#293a49"}]},
 {featureType:"poi",elementType:"labels.text.fill",stylers:[{color:"#aebdcd"}]},
 {featureType:"road",elementType:"geometry",stylers:[{color:"#354657"}]},
 {featureType:"road",elementType:"geometry.stroke",stylers:[{color:"#263544"}]},
 {featureType:"road",elementType:"labels.text.fill",stylers:[{color:"#c1cedb"}]},
 {featureType:"road.highway",elementType:"geometry",stylers:[{color:"#52677c"}]},
 {featureType:"transit",elementType:"geometry",stylers:[{color:"#3b5064"}]},
 {featureType:"water",elementType:"geometry",stylers:[{color:"#111c29"}]},
 {featureType:"water",elementType:"labels.text.fill",stylers:[{color:"#8298ad"}]}
];
const mapErr=(key="googleLoadError")=>{$("#map").innerHTML=`<p class="panel err" style="margin:20px">${T(key)}</p>`;setStat(key)};function googleMapError(){if(gmap){Object.values(gmk).forEach(m=>m.setMap(null));gmk={};gmap=null;gi=null}mapErr(GK?"googleLoadError":"googleKeyMissing")}function buildMarkers(){if(!gmap)return;Object.values(gmk).forEach(m=>m.setMap(null));gmk={};S.filter(s=>s.coords).forEach(s=>{const m=new google.maps.Marker({position:LL(s.coords),map:gmap,title:nm(s),icon:stationIcon("#4A6A85")});m.addListener("click",()=>{gi.setContent(`<strong>${nm(s)}</strong><br>${placeLabel(s.id)}<br>${T("line")}<br><small>${s.coords.join(", ")}</small><div class="map-pin-actions"><button data-trip-set="f" data-station="${s.id}">${T("mapStart")}</button><button data-trip-set="t" data-station="${s.id}">${T("mapEnd")}</button></div>`);gi.open(gmap,m)});gmk[s.id]=m});refreshStationMarkers()}function initGoogle(){window.gm_authFailure=googleMapError;window.__wg=()=>{if(gmap)return;gmap=new google.maps.Map($("#map"),{center:{lat:35.65,lng:10.9},zoom:9,mapTypeControl:false,streetViewControl:false,scrollwheel:false,fullscreenControl:true,zoomControl:true,gestureHandling:"cooperative",styles:document.documentElement.dataset.theme==="dark"?GOOGLE_DARK_STYLES:null});gi=new google.maps.InfoWindow();
  const pts=S.filter(s=>s.coords).map(s=>LL(s.coords));setStat("stationsReady",pts.length);new google.maps.Polyline({path:pts,map:gmap,strokeOpacity:0,icons:[{icon:{path:"M 0,-1 0,1",strokeOpacity:1,strokeColor:"#4A6A85",scale:3},offset:"0",repeat:"14px"}]});
  buildMarkers();const b=new google.maps.LatLngBounds();pts.forEach(p=>b.extend(p));gmap.fitBounds(b,50);if(activeRoute.length>1)drawRoute(activeRoute)};
 const s=document.createElement("script");s.src=`https://maps.googleapis.com/maps/api/js?key=${GK}&callback=__wg&loading=async&language=${lang}`;s.onerror=googleMapError;document.head.appendChild(s)}
function initMap(){if(!GK){mapErr("googleKeyMissing");return}initGoogle()}
// ---- language, theme
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-t]").forEach(e=>{if(!e.closest("#tt"))e.textContent=T(e.dataset.t)});
 $("#swap").setAttribute("aria-label",T("swap"));$("#lang").value=lang;fillSelects();fillTripStations();renderEx();renderTr();if(activeRoute.length)updateTripSummary(activeRoute);syncSimulationText();if(gmap)buildMarkers()}
$("#lang").onchange=e=>{lang=LS.lang=e.target.value;applyLang()};
const setTheme=t=>{document.documentElement.dataset.theme=t;LS.theme=t;if(gmap)gmap.setOptions({styles:t==="dark"?GOOGLE_DARK_STYLES:null})};
setTheme(LS.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"));
$("#theme").onclick=()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark");
$("#burger").onclick=()=>$("#links").classList.toggle("open");
$("#links").onclick=()=>$("#links").classList.remove("open");
$("#date").valueAsDate=new Date();
const setMo=m=>{document.documentElement.dataset.motion=m;LS.motion=m;if(m==="off"&&!simPaused){simElapsed=Math.min(simDuration,performance.now()-simStartedAt);simPaused=true;simMotionPaused=true;cancelAnimationFrame(simFrame);syncSimulationText()}else if(m==="on"&&simMotionPaused){simMotionPaused=false;if(tm&&simElapsed<simDuration)startSimulation()}};setMo(LS.motion||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on"));
$("#motion").onclick=()=>setMo(document.documentElement.dataset.motion==="off"?"on":"off");
addEventListener("scroll",()=>$("nav").classList.toggle("scrolled",scrollY>8),{passive:true});
const io="IntersectionObserver"in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12}):null;
document.querySelectorAll("section>h2,section>p,.feat>div,#map").forEach(e=>{e.classList.add("rv");io?io.observe(e):e.classList.add("in")});
$("#reload").onclick=refreshGoogleMap;
$("#near").onclick=()=>{if(!navigator.geolocation)return setStat("nearFail");navigator.geolocation.getCurrentPosition(p=>{const me=[p.coords.latitude,p.coords.longitude];let b=null;S.filter(s=>s.coords).forEach(s=>{const d=hav(me,s.coords);if(!b||d<b.d)b={s,d}});if(b){$("#mapstat").textContent=`${T("near")}: ${nm(b.s)} (${b.d.toFixed(1)} ${T("km")})`;setTripStation("f",b.s.id);toMap(b.s.id)}},()=>setStat("nearFail"))};
Object.assign(I18N.en,{brandTag:"Your way, connected",heroKicker:"YOUR JOURNEY STARTS HERE",heroCta:"Plan a journey",heroCaption:"Find your way around Tunisia",statRegions:"governorates",statLanguages:"languages",statLine:"mapped rail line",quickLabel:"POPULAR TRIPS",quickSousse:"Sousse → Mahdia",quickMonastir:"Monastir → Mahdia",quickMahdia:"Mahdia → Sousse",backTop:"Back to top",slogan:"Your journey, made easy."});Object.assign(I18N.fr,{brandTag:"Tous les trajets, ensemble",heroKicker:"VOTRE VOYAGE COMMENCE ICI",heroCta:"Planifier un trajet",heroCaption:"Explorez la Tunisie simplement",statRegions:"gouvernorats",statLanguages:"langues",statLine:"ligne ferroviaire",quickLabel:"TRAJETS POPULAIRES",quickSousse:"Sousse → Mahdia",quickMonastir:"Monastir → Mahdia",quickMahdia:"Mahdia → Sousse",backTop:"Retour en haut",slogan:"Votre trajet, en toute sérénité."});Object.assign(I18N.ar,{brandTag:"كل طريق يوصّلك",heroKicker:"رحلتك تبدأ من هنا",heroCta:"خطّط رحلتك",heroCaption:"تنقّل واكتشف تونس بسهولة",statRegions:"ولاية",statLanguages:"لغات",statLine:"خط مترو على الخريطة",quickLabel:"رحلات مقترحة",quickSousse:"سوسة ← المهدية",quickMonastir:"المنستير ← المهدية",quickMahdia:"المهدية ← سوسة",backTop:"العودة للأعلى",slogan:"تخافش، نحنا نهزوك"});document.querySelectorAll("[data-trip-preset]").forEach(b=>b.addEventListener("click",()=>{const [f,t]=b.dataset.tripPreset.split("|");$("#tripFrom").value=f;$("#tripTo").value=t;planTrip();$("#map-s").scrollIntoView({behavior:"smooth"})}));const backTop=$("#backTop");backTop.onclick=()=>scrollTo({top:0,behavior:"smooth"});addEventListener("scroll",()=>backTop.classList.toggle("visible",scrollY>500),{passive:true});const navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll(".links a").forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))}}),{rootMargin:"-35% 0px -55% 0px"});["top","explore","transport","routes","about"].forEach(id=>{const e=document.getElementById(id);if(e)navObserver.observe(e)});applyLang();const shared=new URLSearchParams(location.search);if(st(shared.get("from"))&&st(shared.get("to"))){$("#tripFrom").value=shared.get("from");$("#tripTo").value=shared.get("to")}
initMap();if($("#tripFrom").value&&$("#tripTo").value)planTrip();refreshGoogleMap();
})();
