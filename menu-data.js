/* Black Bear Burger menu. Edit prices, add "img" paths per item. Ingredients are keys of ING (Arabic) with English translation. */
var ING={"عيش بريوش":"Brioche bun","خس":"Lettuce","خيار":"Cucumber","صوص بيج تيستي":"Big Tasty sauce","صوص شيدر":"Cheddar sauce","بصل كريسبي":"Crispy onion","قطعة السماش":"Smash patty","قطعة سماش":"Smash patty","صوص رانش":"Ranch sauce","جرجير":"Arugula","صوص ساموراي حار":"Hot samurai sauce","هالبينو":"Jalapeño","صوص باربيكيو":"BBQ sauce","مشروم":"Mushroom","صوص بوسطن":"Boston sauce","بصل متبل":"Marinated onion","شرائح البيف بيكون":"Beef bacon slices","صوص بلاك بير":"Black Bear sauce","قطعة التشيكن":"Chicken fillet","قطعة تشيكن":"Chicken fillet","صوص بافلو":"Buffalo sauce","صوص سويت شيلي":"Sweet chili sauce","قطعة رومي مدخن":"Smoked turkey","كولسلو":"Coleslaw","عيش تورتيلا":"Tortilla","مايونيز":"Mayo","شيدر":"Cheddar","3 قطع تندر":"3 tenders","فرايز":"Fries","2 عيش":"2 buns","ساندوتش تشيكن":"Chicken sandwich","ساندوتش سماش":"Smash sandwich","عصير":"Juice","لعبة":"Toy","دونر كباب":"Doner kebab","بصل":"Onion","صوص سبايسي":"Spicy sauce"};
var SMASH_BASE=["عيش بريوش","خس","خيار"];
var MENU=[
{id:"smash",ar:"سماش برجر",en:"Smash Burger",tab:"SMASH",badge:{ar:"الأكثر طلباً",en:"BESTSELLER"},items:[
{n:"CLASSIC SMASH",a:"كلاسيك سماش",img:"06-classic-smash",ing:SMASH_BASE.concat(["صوص بيج تيستي","صوص شيدر","بصل كريسبي","قطعة السماش"]),p:{S:120,D:180,T:210}},
{n:"RANCHER SMASH",a:"رانشر سماش",img:"07-rancher-smash",ing:SMASH_BASE.concat(["صوص رانش","صوص شيدر","بصل كريسبي","جرجير","قطعة السماش"]),p:{S:130,D:185,T:220}},
{n:"SAMURAI SMASH",a:"ساموراي سماش",img:"08-samurai-smash",sp:1,ing:SMASH_BASE.concat(["صوص ساموراي حار","صوص شيدر","بصل كريسبي","هالبينو","قطعة السماش"]),p:{S:140,D:185,T:220}},
{n:"CHEESY MUSHROOM SMASH",a:"تشيزي ماشروم سماش",img:"09-cheesy-mushroom-smash",ing:SMASH_BASE.concat(["صوص باربيكيو","صوص شيدر","بصل كريسبي","مشروم","قطعة السماش"]),p:{S:145,D:195,T:230}},
{n:"BLACK BECON",a:"بلاك بيكون",img:"10-black-becon",sp:1,ing:SMASH_BASE.concat(["صوص بوسطن","صوص شيدر","بصل متبل","شرائح البيف بيكون"]),p:{S:150,D:200,T:250}}]},
{id:"chicken",ar:"تشيكن برجر",en:"Chicken Burger",tab:"CHICKEN",badge:{ar:"المفضل",en:"SIGNATURE"},items:[
{n:"CLASSIC CHICKEN",a:"كلاسيك تشيكن",img:"01-classic-chicken",ing:SMASH_BASE.concat(["صوص بلاك بير","صوص شيدر","قطعة التشيكن"]),p:{S:120,D:180}},
{n:"BUFFALO CHICKEN",a:"بافلو تشيكن",img:"02-buffalo-chicken",ing:SMASH_BASE.concat(["صوص بافلو","صوص شيدر","قطعة التشيكن"]),p:{S:130,D:190}},
{n:"CHILI CHICKEN",a:"تشيلي تشيكن",img:"03-chili-chicken",sp:1,ing:SMASH_BASE.concat(["صوص سويت شيلي","هالبينو","صوص شيدر","قطعة التشيكن"]),p:{S:135,D:190}},
{n:"SMOKY CHICKEN",a:"سموكي تشيكن",img:"04-smoky-chicken",ing:SMASH_BASE.concat(["صوص رانش","صوص شيدر","قطعة رومي مدخن","قطعة التشيكن"]),p:{S:140,D:200}},
{n:"COLESLAW CHICKEN",a:"كولسلو تشيكن",img:"05-coleslaw-chicken",ing:["عيش بريوش","كولسلو","صوص شيدر","قطعة التشيكن"],p:{S:140,D:185}}]},
{id:"rap",ar:"راب وبوكسات",en:"Rap & Boxes",tab:"WRAPS & BOXES",items:[
{n:"RAP SPICY",a:"راب سبايسي",img:"12-rap-spicy",sp:1,ing:["عيش تورتيلا","قطعة تشيكن","صوص سويت شيلي","خس","خيار","شيدر","هالبينو"],price:120},
{n:"RAP ORIGINAL",a:"راب أوريجنال",img:"11-rap-original",ing:["عيش تورتيلا","قطعة تشيكن","مايونيز","شيدر","خس","خيار"],price:110},
{n:"BEAR BOX",a:"بير بوكس",img:"13-bear-box",ing:["3 قطع تندر","فرايز","كولسلو","صوص شيدر","2 عيش"],price:150}]},
{id:"kids",ar:"وجبات أطفال",en:"Happy Meal",tab:"KIDS",note:{ar:"مع عصير ولعبة",en:"Comes with juice and a toy"},items:[
{n:"HAPPY MEAL CHICKEN",a:"هابي ميل تشيكن",img:"14-happy-meal-chicken",ing:["ساندوتش تشيكن","فرايز","عصير","لعبة"],price:120},
{n:"HAPPY MEAL SMASH",a:"هابي ميل سماش",img:"15-happy-meal-smash",ing:["ساندوتش سماش","فرايز","عصير","لعبة"],price:130}]},
{id:"apps",ar:"مقبلات",en:"Appetizers",tab:"SIDES",list:1,items:[
{ar:"مياه",en:"Water",price:10},{ar:"V Cola",en:"V Cola",price:25},{ar:"فرايز",en:"Fries",price:35},{ar:"كومبو",en:"Combo",price:50},{ar:"تشيزي فرايز",en:"Cheesy Fries",price:65},
{ar:"سماش فرايز",en:"Smash Fries",ing:["فرايز","قطعة سماش","هالبينو","صوص شيدر"],price:95},
{ar:"تشيكن فرايز",en:"Chicken Fries",ing:["فرايز","قطعة تشيكن","هالبينو","صوص شيدر"],price:95},
{ar:"سموكي فرايز",en:"Smoky Fries",ing:["فرايز","قطعة رومي مدخن","صوص شيدر"],price:75},
{ar:"لودد دونر كباب",en:"Loaded Doner Kebab",ing:["فرايز","دونر كباب","بصل","صوص سبايسي","صوص شيدر"],price:100},
{ar:"شيدر هالبينو",en:"Cheddar Jalapeño",price:60},{ar:"موتزريلا ستيكس",en:"Mozzarella Sticks",price:55},{ar:"أونيون رينجز",en:"Onion Rings",price:50},{ar:"كولسلو",en:"Coleslaw",price:35}]},
{id:"extras",ar:"إضافات وصوصات",en:"Add-ons & Sauces",tab:"EXTRAS",list:1,groups:[
{ar:"إضافات",en:"Add-ons",items:[{ar:"إضافة قطعة فراخ",en:"Extra chicken piece",price:65},{ar:"إضافة قطعة سماش",en:"Extra smash patty",price:70},{ar:"قطعة سموكي",en:"Smoky piece",price:30},{ar:"قطعة بيف بيكون",en:"Beef bacon piece",price:30}]},
{ar:"إكسترا صوص",en:"Extra sauces",items:[{ar:"صوص شيدر",en:"Cheddar sauce",price:30},{ar:"صوص رانش",en:"Ranch sauce",price:25},{ar:"صوص بافلو",en:"Buffalo sauce",price:25},{ar:"صوص ساموراي الحار",en:"Spicy samurai sauce",price:20},{ar:"صوص بيج تيستي",en:"Big Tasty sauce",price:25},{ar:"صوص سويت شيلي",en:"Sweet chili sauce",price:20},{ar:"صوص باربيكيو",en:"BBQ sauce",price:20}]}]}
];

var SIZES={S:{ar:"فردي",en:"Single"},D:{ar:"دبل",en:"Double"},T:{ar:"تربل",en:"Triple"}};
