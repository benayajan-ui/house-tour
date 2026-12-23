// catalogue, colours and the ready-made styles.  x,z = metres on the architect's plan, r = degrees (0 = facing the garden side)
export const NAMES={sofa2:'ספה זוגית',sofa3:'ספה תלת־מושבית',sofaL:'ספה ארוכה נמוכה',corner:'ספה בצורת ר׳',chaise:'ספה עם שזלונג',
barrel:'כורסה עגולה',club:'כורסת בד',modarm:'כורסה מודרנית',lounge:'כורסת עור',classic:'כורסה קלאסית',pouf:'הדום',
tx:'שולחן העץ שלכם, רגלי X',t240:'שולחן ארוך 2.40',t200:'שולחן 2.00 רגלי מתכת',tsq:'שולחן ריבועי',tround:'שולחן עגול',tmarble:'שולחן עגול משיש',
crect:'שולחן סלון מלבני',csq:'שולחן סלון ריבועי',cdrum:'זוג שולחנות עגולים',cmarble:'שולחן שיש עגול',cph:'שולחן סלון נמוך',
stb:'כיסאות בר עם גב',sto:'כיסאות בר ללא גב',rug30:'שטיח גדול',rug24:'שטיח בינוני',rugr:'שטיח עגול',flamp:'מנורת עמידה קשת',tripod:'מנורת חצובה',side:'שולחן צד עם מנורה',
tv:'מזנון נמוך וטלוויזיה קעורה',cab:'מזנון עץ',shelf:'כוננית',plant1:'צמח גבוה',plant2:'צמח בעציץ',plant4:'עציץ קטן',art1:'תמונה רחבה',art2:'תמונה לאורך',art3:'תמונה ריבועית',
gsofa:'ספת גינה',garm:'כורסת גינה',gtable:'שולחן גינה נמוך',gset:'שולחן וכיסאות גינה',fire:'מדורת אבן',planter:'אדנית',tsm:'שולחן עגול קטן',bedU:'מיטה זוגית מרופדת',bedS:'מיטה זוגית מעץ',bedP:'מיטה נמוכה עם ראש רחב',bed1U:'מיטת יחיד מרופדת',bed1S:'מיטת יחיד מעץ',bed1P:'מיטת יחיד נמוכה',night:'שידת לילה',nightS:'שידת לילה צרה',wardP:'ארון עם מסגרות',wardW:'ארון עץ',wardS:'ארון צר',desk:'שולחן עבודה וכיסא',bench:'ספסל',chest:'שידת מגירות',tv120:'מזנון קטן וטלוויזיה',bed1H:'מיטת בית עם אורות',toys:'כוננית צעצועים',teddy:'דובי גדול',sbed:'ספה נפתחת, סגורה',sbedO:'ספה נפתחת, פתוחה למיטה',bedK:'מיטת הורים רחבה',rug16:'שטיח עגול קטן',art4:'תמונה לחדר ילדים'};
export const CATS={sofa:'ספה',arm:'כורסה',table:'פינת אוכל',coffee:'שולחן סלון',stool:'כיסאות בר',rug:'שטיח',lamp:'תאורה',store:'מזנון וכוננית',bed:'מיטה זוגית',sbed:'ספה נפתחת',bed1:'מיטת יחיד',night:'שידת לילה',ward:'ארון',desk:'שולחן עבודה',kids:'לחדר ילדים',chest:'שידה וטלוויזיה',bench:'ספסל',plant:'צמחים',art:'תמונות',gsofa:'ישיבה בגינה',gtable:'שולחן ומדורה',gplant:'אדניות'};
export const CHAIRS={chu:'מרופד',chw:'עץ',chp:'קלאסי'};
export const SEATS={tx:8,t240:8,t200:6,tsq:4,tround:4,tmarble:6,tsm:4};
export const COLORS=[['שמנת','#e9dfcf'],['אבן','#c9bda9'],['אפור בהיר','#b9babb'],['פחם','#47494c'],['טרקוטה','#b0623f'],['חרדל','#bd8f3c'],['ירוק מרווה','#8b9a7c'],['ירוק בקבוק','#24443a'],['כחול','#3f5a78'],['קוניאק','#93562f'],['ורוד עתיק','#c39a8c'],['ורוד בהיר','#e6bdb8'],['לילך','#b7a6c6'],['שחור','#232325']];
export const FABRICS={boucle:'בוקלה',linen:'פשתן',velvet:'קטיפה',wool:'צמר',leather:'עור'};
export const WOODS={oak:['אלון','oakv','#f2dcc0'],walnut:['אגוז','walnutv','#b3a593'],dark:['כהה','blackv','#5b4537'],white:['לבן','blackv','#fffaf2'],black:['שחור','blackv','#25211f']};
export const WALLS=[['לבן שבור','#ece6da'],['לבן נקי','#f3f2ee'],['חול','#dccdb6'],['אפרסק','#dfc0a6'],['מרווה','#b7bfa8'],['אפור חם','#aaa196'],['כחול עמוק','#4f6071'],['פחם','#5a5753'],['ורוד רך','#ecd3cb'],['לילך רך','#ddd3e0']];
/* rooms with a wall colour of their own: the girl's room and the parents' room */
/* pots at the apartment's front door */
export const PORCH=[{k:'planter',x:3.36,z:-.55,r:90,f:1},{k:'plant2',x:1.55,z:1.13,r:0,f:1}];
export const ROOMWALL={warm:{bed_east:'#eccfc5',master:'#d8c5b0'},scandi:{bed_east:'#eedcdc',master:'#d5d9d6'},rustic:{bed_east:'#ecd0bd',master:'#c6c5a8'},dark:{bed_east:'#cfb0ae',master:'#55605a'}};
export const FLOORS={tileL:['מרצפות גדולות בהירות','#efe9de'],lam:['פרקט עץ','#c49c6c']}; // only these two, by request
export const KITCHEN='#7f8a74'; // the kitchen the family already has: same colour in every style
const G=[
 {k:'gsofa',x:-2.17,z:12.7,r:90,wood:'oak',fab:'#e4dccb',fx:'linen'},{k:'garm',x:-.75,z:11.0,r:0,wood:'oak',fab:'#e4dccb',fx:'linen'},{k:'garm',x:-.75,z:14.2,r:180,wood:'oak',fab:'#e4dccb',fx:'linen'},{k:'gtable',x:-.95,z:12.65,r:90,wood:'oak'},
 {k:'gset',x:7.9,z:12.7,r:20},{k:'planter',x:.7,z:8.72,r:0},{k:'planter',x:7.3,z:8.72,r:0},{k:'plant2',x:-2.2,z:10.65,r:0}];
const g=(...o)=>[...G.map(a=>({...a})),...o];
export const STYLES={
 warm:{name:'מודרני חם',dot:['#e9dfcf','#9a6a45','#b0623f'],wall:'#ece6da',floor:'tileL',curtain:'#e9e0d0',metal:'#2b2826',
  pal:{fab:'#e9dfcf',fab2:'#b0623f',fab3:'#c9b79b',fx:'boucle',wood:'walnut',rug:'#e6dccb',rugP:'lines',art:'warm'},items:g(
  {k:'corner',x:20.33,z:6.41,r:180},{k:'rug30',x:19.45,z:4.85,r:0},{k:'cdrum',x:19.2,z:4.95,r:0},{k:'barrel',x:17.35,z:5.0,r:80,fab:'#c08a63'},{k:'tv',x:18.35,z:2.60,r:0},{k:'flamp',x:18.45,z:7.2,r:180},{k:'plant1',x:16.75,z:7.05,r:0},
  {k:'tx',x:14.9,z:3.62,r:0,ch:'chu',cf:'#d9ccb8'},{k:'stb',x:15.86,z:6.44,r:-90,fab:'#c9b79b'},{k:'art1',x:20.35,y:1.72,z:7.555,r:180})},
 scandi:{name:'סקנדינבי',dot:['#f3f2ee','#d9b98c','#8fa3ad'],wall:'#f3f2ee',floor:'lam',curtain:'#f2f0ea',metal:'#33363a',
  pal:{fab:'#b9babb',fab2:'#8fa3ad',fab3:'#e6dfd2',fx:'wool',wood:'oak',rug:'#f1ece1',rugP:'berber',art:'scandi'},items:g(
  {k:'sofa3',x:19.55,z:6.95,r:180},{k:'rug30',x:19.4,z:5.15,r:0},{k:'crect',x:19.45,z:5.35,r:0},{k:'modarm',x:17.45,z:5.5,r:85},{k:'modarm',x:21.1,z:4.6,r:-60},{k:'tv',x:18.35,z:2.6,r:0},{k:'side',x:18.1,z:7.1,r:0},{k:'shelf',x:17.1,z:7.34,r:180},{k:'plant2',x:21.2,z:2.95,r:0},{k:'tripod',x:21.12,z:7.1,r:0},
  {k:'tx',x:14.9,z:3.62,r:0,ch:'chw'},{k:'sto',x:15.86,z:6.44,r:-90,fab:'#e6dfd2',wood:'oak'},{k:'art2',x:19.14,y:1.65,z:7.555,r:180},{k:'art2',x:19.96,y:1.65,z:7.555,r:180})},
 rustic:{name:'כפרי',dot:['#dccdb6','#b0623f','#8b9a7c'],wall:'#e6d6bd',floor:'lam',curtain:'#e8dcc4',metal:'#3a2f26',
  pal:{fab:'#ddd0b9',fab2:'#8b9a7c',fab3:'#b0623f',fx:'linen',wood:'oak',rug:'#a4503a',rugP:'kilim',art:'rustic'},items:g(
  {k:'chaise',x:19.95,z:6.69,r:180},{k:'rug30',x:19.4,z:4.75,r:0},{k:'csq',x:19.3,z:4.85,r:0},{k:'classic',x:17.55,z:4.4,r:75},{k:'pouf',x:17.65,z:5.75,r:0,fab:'#b0623f'},{k:'tv',x:18.35,z:2.6,r:0},{k:'tripod',x:17.95,z:7.1,r:0},{k:'plant1',x:16.75,z:7.05,r:0},
  {k:'tx',x:14.9,z:3.62,r:0,ch:'chw'},{k:'stb',x:15.86,z:6.44,r:-90},{k:'art3',x:19.95,y:1.72,z:7.555,r:180},{k:'plant2',x:21.2,z:2.95,r:0})},
 dark:{name:'יוקרתי כהה',dot:['#5a5753','#24443a','#b8935a'],wall:'#7a736a',floor:'tileL',curtain:'#8b8378',metal:'#b08a4e',
  pal:{fab:'#24443a',fab2:'#b08a4e',fab3:'#8b8378',fx:'velvet',wood:'dark',rug:'#cfc6b8',rugP:'abstract',art:'dark'},items:g(
  {k:'sofaL',x:19.75,z:6.96,r:180},{k:'rug30',x:19.7,z:5.15,r:0},{k:'cmarble',x:19.7,z:5.25,r:0},{k:'lounge',x:17.35,z:5.3,r:75},{k:'club',x:21.05,z:4.1,r:-60,fab:'#6b5a4a'},{k:'tv',x:18.35,z:2.60,r:0},{k:'flamp',x:17.7,z:7.2,r:180},{k:'plant1',x:16.75,z:7.05,r:0},
  {k:'tx',x:14.9,z:3.62,r:0,ch:'chu',cf:'#5d5148'},{k:'stb',x:15.86,z:6.44,r:-90,fab:'#5d5148'},{k:'art1',x:19.75,y:1.72,z:7.555,r:180})}};

/* furniture of all the other rooms, placed as on the architect's plan (f:1 = upper floor). Every style gets its own beds, wardrobes and colours */
export function ROOMSET(id){
 const T={warm:['U','P','#d9ccb8','#b0623f','#8b9a7c'],scandi:['S','P','#e6dfd2','#8fa3ad','#b9babb'],rustic:['S','W','#ddd0b9','#8b9a7c','#b0623f'],dark:['P','W','#8b8378','#24443a','#6b5a4a']}[id],[b,w,c1,c2,c3]=T,B='bed'+b,S='bed1'+b,W='ward'+w,
  u=(...L)=>L.map(i=>({...i,f:1})),wide=b==='P'?.21:0,
  // girl's room: blanket, cushions, details, wood, chair, rug, wardrobe
  g={warm:['#f1dfd6','#d08f84','#ead0c4','white','#d08f84','#f3e4da','#fbf3ee'],scandi:['#f3e6e4','#c9a3b4','#d9cfe0','oak','#d9b3bb','#f4ebe6','#fbf7f5'],rustic:['#f0dcc9','#c9786a','#a8b08f','oak','#d79c86','#f1e0cc','#f7eadb'],dark:['#e9cfcb','#b08a4e','#c9a0a2','white','#c9a0a2','#e8d5d0','#ecd9d5']}[id],girl={fab:g[0],fab2:g[1],fab3:g[2],wood:g[3],fx:'linen'},
  // parents' room: blanket, throw, headboard
  m={warm:['#efe6d8','#8a5a41','#bfa588','#c9b79b'],scandi:['#f0eee8','#6f8893','#b4bab8','#8fa3ad'],rustic:['#ece2cf','#7d8a66','#b8a27e','#b0623f'],dark:['#cfc4b4','#24443a','#3c5a4e','#b08a4e']}[id];
 return[
  {k:'sbed',x:11.9,z:.81,r:0,fab:c1,fx:id==='dark'?'velvet':'linen'},{k:'night',x:10.63,z:.52,r:0},{k:'night',x:13.17,z:.52,r:0},{k:W,x:12.3,z:3.315,r:180},{k:'art1',x:11.9,y:1.86,z:.305,r:0},{k:'rug24',x:11.9,z:1.98,r:0},
  {k:S,x:1.44,z:2.47,r:90,fab:c2},{k:'nightS',x:.57,z:3.14,r:90},{k:W,x:3.535,z:2.775,r:-90},{k:'desk',x:1.45,z:4.265,r:180},{k:'rug24',x:1.95,z:3.45,r:0},{k:'art2',x:1.3,y:1.7,z:1.98,r:0},
  {k:S,x:1.44,z:5.465,r:90,fab:c2},{k:S,x:.84,z:7.01,r:180,fab:c3},{k:W,x:3.535,z:7.27,r:-90},{k:'rug24',x:2.25,z:6.75,r:90},{k:'nightS',x:1.53,z:7.88,r:180},{k:'art2',x:1.3,y:1.7,z:4.98,r:0},
  {k:'desk',x:6.35,z:5.67,r:0},{k:'sofa2',x:6.15,z:7.57,r:180},{k:'rug24',x:6.05,z:6.35,r:0},{k:'plant2',x:4.45,z:7.68,r:0},
  ...u({k:'tv120',x:3.31,z:2.22,r:0},{k:'chaise',x:3.75,z:3.95,r:180},{k:'csq',x:3.2,z:3.1,r:0},{k:'rug24',x:3.6,z:3.0,r:0},{k:'tsm',x:6.28,z:2.72,r:0,ch:id==='warm'||id==='dark'?'chu':'chw'},{k:'art2',x:4.6,y:4.85,z:4.785,r:180},
   {k:'wardS',x:2.96,z:5.205,r:0},{k:b==='P'?'bedU':B,x:3.9,z:6.97,r:180,fab:c2},{k:'nightS',x:2.8,z:7.855,r:180},{k:'nightS',x:5.0,z:7.855,r:180},{k:'rug24',x:3.9,z:6.5,r:0},
   {k:b==='P'?'bedU':B,x:9.95,z:6.26,r:-90,fab:c1},{k:'nightS',x:10.84,z:5.17,r:-90},{k:'nightS',x:10.83,z:7.34,r:-90},{k:'wardS',x:8.27,z:7.77,r:180},{k:'art1',x:11.055,y:5.0,z:6.26,r:-90},{k:'rug24',x:9.35,z:6.26,r:90},
   {k:W,x:9.64,z:.62,r:0},{k:'wardS',x:9.15,z:1.5,r:90},{k:'bedK',x:12.08,z:1.41,r:0,fab:m[0],fab2:m[1],fab3:m[2],fx:'linen'},{k:'night',x:10.81,z:.52,r:0},{k:'nightS',x:13.32,z:.54,r:0},{k:'bench',x:11.9,z:2.76,r:0,fab3:m[1]},{k:'art1',x:12.08,y:5.05,z:.305,r:0},{k:'rug30',x:12.08,z:1.78,r:0},
   {k:'wardP',x:14.5,z:5.475,r:0,lacq:g[6]},{k:'bed1H',x:14.23,z:7.03,r:-90,...girl},{k:'toys',x:12.55,z:7.34,r:180,...girl},{k:'desk',x:11.86,z:6.22,r:90,fab:g[4],wood:g[3]},{k:'teddy',x:13.4,z:5.52,r:20,fab:'#d8b48f',fab2:g[1],fx:'boucle'},{k:'rug16',x:13.25,z:6.2,r:0,rug:g[5],rugP:'daisy'},{k:'art4',x:11.275,y:4.95,z:6.22,r:90,kid:g},
   ...PORCH,{k:'gset',x:17.3,z:5.0,r:90},{k:'garm',x:18.5,z:3.0,r:-45,wood:'oak',fab:'#e4dccb',fx:'linen'},{k:'plant2',x:18.7,z:7.1,r:0},{k:'garm',x:1.55,z:4.05,r:-90,wood:'oak',fab:'#e4dccb',fx:'linen'},{k:'garm',x:1.55,z:5.95,r:-90,wood:'oak',fab:'#e4dccb',fx:'linen'},{k:'plant2',x:.85,z:2.4,r:0},{k:'plant2',x:.85,z:7.65,r:0})]}
