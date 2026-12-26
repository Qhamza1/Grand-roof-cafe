/* Gusteau Pizza menu (menu2026-april). Prices are L / XL / F in EGP. Photos: gu-<img>.jpg. Ingredient pairs are [Arabic, English]. */
var P={sauce:["صوص البيتزا","Pizza sauce"],mozz:["موتزريلا طبيعي","natural mozzarella"],xmozz:["اكسترا موتزريلا طبيعي","extra natural mozzarella"],ranch:["صوص رانش","ranch sauce"],bbq:["صوص باربيكيو","BBQ sauce"],buff:["صوص بافلو","buffalo sauce"],
pep:["فلفل ألوان","mixed peppers"],gpep:["فلفل أخضر","green pepper"],onion:["بصل","onion"],sonion:["شرائح بصل","sliced onion"],olive:["زيتون","olives"],
chick:["دجاج","chicken"],crispy:["دجاج كرسبي","crispy chicken"],turkey:["شرائح رومي مدخن","smoked turkey slices"],shaw:["شرائح شاورما سيخ","skewer shawarma slices"],
shrimp:["جمبري","shrimp"],crab:["قطع كابوريا","crab sticks"],tuna:["تونة","tuna"],salmon:["شرائح سالمون مدخن","smoked salmon slices"],
pepperoni:["شرائح بيروني","pepperoni slices"],sausage:["قطع سجق","sausage pieces"],pastrami:["شرائح بسطرمة","pastrami slices"],beef:["شرائح شاورما لحم","beef shawarma slices"]};
var SIZES={L:{ar:"لارج",en:"Large"},XL:{ar:"إكس لارج",en:"X Large"},F:{ar:"فاميلي",en:"Family"}};
var S=P.sauce,M=P.mozz;
var CATS=[
{id:"classic",ar:"كلاسيك",en:"Classic Pizza",tab:"CLASSIC",items:[
{ar:"مارجريتا",en:"Margherita",img:"01-margherita",ing:[S,P.xmozz],p:[130,170,220]},
{ar:"خضار",en:"Veggie",img:"02-veggie",ing:[S,P.xmozz,P.pep,P.onion,P.olive],p:[140,180,220]},
{ar:"مشكل جبن",en:"Mixed Cheese",img:"03-mixed-cheese",ing:[S,M,["جبن جودة","Gouda"],["جبن كيري","Kiri cheese"]],p:[180,240,310]},
{ar:"بلو تشيز",en:"Blue Cheese",img:"04-blue-cheese",ing:[S,M,["جبن جودة","Gouda"],["جبن ريكفورد","Roquefort cheese"]],p:[180,240,310]}]},
{id:"chicken",ar:"دجاج",en:"Chicken",tab:"CHICKEN",items:[
{ar:"دجاج رانش",en:"Chicken Ranch",img:"05-chicken-ranch",ing:[S,M,P.chick,P.ranch],p:[170,220,300]},
{ar:"دجاج رانش مدخن",en:"Smoked Chicken Ranch",img:"06-smoked-chicken-ranch",ing:[S,M,P.chick,P.turkey,P.ranch],p:[170,220,300]},
{ar:"دجاج باربكيو",en:"BBQ Chicken",img:"07-bbq-chicken",ing:[S,M,P.chick,P.gpep,P.sonion,P.bbq],p:[170,220,300]},
{ar:"شاورما دجاج",en:"Chicken Shawarma",img:"08-chicken-shawarma",ing:[S,M,P.shaw],p:[170,220,300]},
{ar:"كرسبي",en:"Crispy",img:"09-crispy",ing:[S,M,P.crispy,P.ranch],p:[170,220,300]},
{ar:"بافلو تشيكن",en:"Buffalo Chicken",img:"10-buffalo-chicken",ing:[S,M,P.crispy,P.buff],p:[170,220,300]}]},
{id:"sea",ar:"سي فود",en:"Sea Foods",tab:"SEA FOODS",items:[
{ar:"سي فود",en:"Sea Food",img:"11-sea-food",ing:[S,M,P.shrimp,P.crab,P.pep],p:[230,300,415]},
{ar:"جمبري",en:"Shrimp",img:"12-shrimp",ing:[S,M,P.shrimp,P.pep],p:[210,290,390]},
{ar:"تونة رانش",en:"Tuna Ranch",img:"13-tuna-ranch",ing:[S,M,P.tuna,P.onion,P.gpep,P.olive,P.ranch],p:[200,280,380]},
{ar:"جمبري رانش",en:"Shrimp Ranch",img:"14-shrimp-ranch",ing:[S,M,P.shrimp,P.pep,P.ranch],p:[220,300,400]},
{ar:"سي رانش",en:"Sea Ranch",img:"15-sea-ranch",ing:[S,M,P.shrimp,P.crab,P.pep,P.ranch],p:[240,310,425]},
{ar:"سالمون مدخن",en:"Smoked Salmon",img:"16-smoked-salmon",ing:[S,M,P.salmon],p:[240,310,425]}]},
{id:"meat",ar:"لحوم",en:"Meat",tab:"MEAT",items:[
{ar:"بيروني",en:"Pepperoni",img:"17-pepperoni",ing:[S,M,P.pepperoni],p:[180,230,310]},
{ar:"سجق",en:"Sausage",img:"18-sausage",ing:[S,M,P.sausage,P.gpep,P.onion],p:[180,230,310]},
{ar:"بسطرمة",en:"Pastrami",img:"19-pastrami",ing:[S,M,P.pastrami,P.gpep],p:[180,230,310]},
{ar:"مكس شرقي",en:"Oriental Mix",img:"20-oriental-mix",ing:[S,M,P.pastrami,P.sausage,P.gpep,P.onion],p:[180,230,310]},
{ar:"سوبر جوستو",en:"Super Gusto",img:"21-super-gusto",ing:[S,M,P.sausage,P.pepperoni,P.gpep,P.onion,P.olive],p:[180,230,310]},
{ar:"شاورما لحم",en:"Beef Shawarma",img:"22-beef-shawarma",ing:[S,M,P.beef,P.onion],p:[180,230,310]}]},
{id:"four",ar:"فور سيزون",en:"Four Seasons",tab:"FOUR SEASONS",items:[
{ar:"فور سيزون دجاج",en:"Four Seasons Chicken",img:"23-four-seasons-chicken",ing:[["رانش","ranch"],["باربيكيو","BBQ"],["شاورما","shawarma"],["كرسبي","crispy"]],price:320},
{ar:"فور سيزون لحوم",en:"Four Seasons Meat",img:"24-four-seasons-meat",ing:[["بيروني","pepperoni"],["سجق","sausage"],["بسطرمة","pastrami"],["شاورما لحم","beef shawarma"]],price:320},
{ar:"فور سيزون",en:"Four Seasons",img:"25-four-seasons",ing:[["مارجريتا","margherita"],["مشكل جبن","mixed cheese"],["خضار","veggie"],["بلو تشيز","blue cheese"]],price:320}]},
{id:"apps",ar:"مقبلات",en:"Appetizers",tab:"APPETIZERS",list:1,items:[
{ar:"تشيكن وينجز",en:"Chicken Wings",price:80},{ar:"فرايز",en:"Fries",price:50},{ar:"فرايز شيدر هالبينو",en:"Cheddar Jalapeño Fries",price:70},{ar:"زجاجة مياه معدنية",en:"Mineral Water Bottle",price:10},{ar:"في كولا",en:"V Cola",price:25}]}
];
