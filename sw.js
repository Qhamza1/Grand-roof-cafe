/* Grand Roof — service worker. Whole site works offline; fonts are cached after the first online visit. */
'use strict';
var VERSION='v15';
var SHELL_CACHE='gr-shell-'+VERSION, IMG_CACHE='gr-img-v4', FONT_CACHE='gr-font-v1';
var KEEP=[SHELL_CACHE,IMG_CACHE,FONT_CACHE];
var SHELL=[
 "index.html",
 "gusteau.html",
 "cravella.html",
 "black-bear.html",
 "contact.html",
 "location.html",
 "pay.html",
 "app.js",
 "cravella-data.js",
 "cravella.css",
 "cravella.js",
 "grand-cafe.html",
 "grand-cafe-data.js",
 "grand-cafe.css",
 "grand-cafe.js",
 "gusteau-data.js",
 "gusteau.css",
 "gusteau.js",
 "home.css",
 "menu-data.js",
 "menu.css",
 "menu.js",
 "nav.css",
 "pay.js",
 "styles.css",
 "sw-register.js",
 "theme.css",
 "manifest.webmanifest",
 "facade.jpg",
 "bb-mark.png",
 "card-blackbear.jpg",
 "card-cravella.jpg",
 "card-grandcafe.jpg",
 "card-gusteau.jpg",
 "gu-mark.png",
 "instapay.svg",
 "logo-blackbear.jpg",
 "logo-cravella.jpg",
 "logo-grandroof.jpg",
 "logo-gusteau.jpg",
 "icons-icon-192.png",
 "icons-icon-512.png",
 "icons-icon-maskable-512.png"
];
var IMAGES=["gc-t-new_iced-tea_mango_v2.jpg", "gc-29_red_bull_original_v2.jpg", "gc-t-30_mineral_water_v2.jpg", "gc-t-new_crepe_nutella.jpg", "gc-t-new_om-ali_classic.jpg", "gc-01_single_espresso.jpg", "gc-01_caramel_macchiato.jpg", "gc-t-02_pistachio_latte_mocha.jpg", "gc-t-03_single_turkish_coffee.jpg", "gc-t-04_fruit_sahlab.jpg", "gc-t-05_fruit_tea.jpg", "gc-06_iced_spanish_latte.jpg", "gc-t-07_classic_frappuccino.jpg", "gc-t-11_strawberry.jpg", "gc-12_angry_strawberry.jpg", "gc-t-13_lemon_mint.jpg", "gc-t-14_fresh_mint_lemon.jpg", "gc-t-15_dark_chocolate_waffle.jpg", "gc-t-16_pistachio_bubble_waffle.jpg", "gc-17_dark_chocolate_pancakes.jpg", "gc-t-18_nutella_ice_cream.jpg", "gc-t-19_oreo_madness.jpg", "gc-t-20_lotus_taco.jpg", "gc-21_nutella_croissant.jpg", "gc-t-26_cut_fruit_salad.jpg", "gc-t-27_sauce.jpg", "gc-t-28_red_grape_boba.jpg", "gc-t-31_pina_colada.jpg", "bb-01-classic-chicken.jpg", "bb-02-buffalo-chicken.jpg", "bb-03-chili-chicken.jpg", "bb-04-smoky-chicken.jpg", "bb-05-coleslaw-chicken.jpg", "bb-06-classic-smash.jpg", "bb-07-rancher-smash.jpg", "bb-08-samurai-smash.jpg", "bb-09-cheesy-mushroom-smash.jpg", "bb-10-black-becon.jpg", "bb-11-rap-original.jpg", "bb-12-rap-spicy.jpg", "bb-13-bear-box.jpg", "bb-14-happy-meal-chicken.jpg", "bb-15-happy-meal-smash.jpg", "cr-01_bakery_01_plain_croissant.jpg", "cr-01_bakery_02_nutella_croissant.jpg", "cr-01_bakery_03_nutella_brownie_stick.jpg", "cr-01_bakery_04_nutella_molten_cake.jpg", "cr-01_bakery_05_mini_donuts_box.jpg", "cr-01_bakery_06_mini_cinnamon_box.jpg", "cr-01_bakery_07_mini_brownies_box.jpg", "cr-01_bakery_08_mini_sandwiches_box.jpg", "cr-01_bakery_09_mini_croissant_box.jpg", "cr-01_bakery_10_mini_pizza_box.jpg", "cr-01_bakery_11_baton_sale_box.jpg", "cr-01_bakery_12_crissina_with_sesame_box.jpg", "cr-01_bakery_13_crissina_with_honey_box.jpg", "cr-01_bakery_14_rumi_croissant.jpg", "cr-01_bakery_15_vita_croissant.jpg", "cr-01_bakery_16_vita_pate.jpg", "cr-01_bakery_17_rumi_pate.jpg", "cr-01_bakery_18_caramel_brownie_stick.jpg", "cr-01_bakery_19_lotus_brownie_stick.jpg", "cr-01_bakery_20_vegetable_pizza_piece.jpg", "cr-02_kahk_biscuits_01_kahk_plain.jpg", "cr-02_kahk_biscuits_02_chocolate_biscuits.jpg", "cr-02_kahk_biscuits_03_vanilla_biscuits.jpg", "cr-02_kahk_biscuits_04_sable.jpg", "cr-02_kahk_biscuits_05_petit_fours.jpg", "cr-02_kahk_biscuits_06_mix_box_x_large.jpg", "cr-02_kahk_biscuits_07_mix_box_large.jpg", "cr-02_kahk_biscuits_08_ghorayeba.jpg", "cr-02_kahk_biscuits_09_kahk_pocket_pistachio.jpg", "cr-02_kahk_biscuits_10_kahk_pocket_chocolate.jpg", "cr-02_kahk_biscuits_11_kahk_pocket_lotus.jpg", "cr-02_kahk_biscuits_12_kahk_malban.jpg", "cr-02_kahk_biscuits_13_kahk_agwa.jpg", "cr-02_kahk_biscuits_14_coconut_biscuits.jpg", "cr-02_kahk_biscuits_15_kahk_nut.jpg", "cr-02_kahk_biscuits_16_orange_biscuits.jpg", "cr-02_kahk_biscuits_17_khak_agameya_goz.jpg", "cr-02_kahk_biscuits_18_maamoul_malban.jpg", "cr-02_kahk_biscuits_19_maamoul_agwa.jpg", "cr-02_kahk_biscuits_20_plain_minin.jpg", "cr-02_kahk_biscuits_21_ajwa_minin.jpg", "cr-02_kahk_biscuits_22_cookies.jpg", "cr-02_kahk_biscuits_23_plain_qurs.jpg", "cr-03_oriental_sweets_01_plain_basbousa.jpg", "cr-03_oriental_sweets_02_nammoura.jpg", "cr-03_oriental_sweets_03_warbat_with_nuts.jpg", "cr-03_oriental_sweets_04_nutella_konafa_asawer.jpg", "cr-03_oriental_sweets_05_lotus_konafa_asawer.jpg", "cr-03_oriental_sweets_06_baklawa_with_nuts.jpg", "cr-03_oriental_sweets_07_oriental_sweets_small_box.jpg", "cr-03_oriental_sweets_08_oriental_sweets_medium_box.jpg", "cr-03_oriental_sweets_09_oriental_sweets_large.jpg", "cr-03_oriental_sweets_10_metdala_caramel_medium.jpg", "cr-03_oriental_sweets_11_cream_filled_balah_el_sham_box_21_pcs.jpg", "cr-03_oriental_sweets_12_plain_balah_el_sham_box_25_pcs.jpg", "cr-03_oriental_sweets_13_basbousa_with_nuts.jpg", "cr-03_oriental_sweets_14_konafa_with_nutella.jpg", "cr-03_oriental_sweets_15_harissa_with_nuts.jpg", "cr-03_oriental_sweets_16_konafa_with_mango.jpg", "cr-03_oriental_sweets_17_plain_harissa.jpg", "cr-03_oriental_sweets_18_konafa_with_nuts.jpg", "cr-03_oriental_sweets_19_warbat_with_cream.jpg", "cr-03_oriental_sweets_20_hijazi.jpg", "cr-04_western_01_nutella_eclair.jpg", "cr-04_western_02_caramel_eclair.jpg", "cr-04_western_03_pistachio_eclair.jpg", "cr-04_western_04_mille_feuille_nutella.jpg", "cr-04_western_05_mille_feuille_jam.jpg", "cr-04_western_06_mille_feuille_sucre.jpg", "cr-04_western_07_swiss_roll_chocolate.jpg", "cr-04_western_08_swiss_roll_caramel.jpg", "cr-04_western_09_swiss_roll_fruit.jpg", "cr-04_western_10_gateau_chocolate.jpg", "cr-04_western_11_gateau_mango.jpg", "cr-04_western_12_gateau_lemon.jpg", "cr-04_western_13_mini_eclair_box.jpg", "cr-04_western_14_cake_pops.jpg", "cr-04_western_15_cravella_fruite_box.jpg", "cr-04_western_16_mini_gateau_box.jpg", "cr-04_western_17_soiree_box.jpg", "cr-05_cups_01_nutella_bubbles_cup.jpg", "cr-05_cups_02_pistachio_bubbles_cup.jpg", "cr-05_cups_03_caramel_bubbles_cup.jpg", "cr-05_cups_04_trilecha_nutella_cup.jpg", "cr-05_cups_05_trilecha_caramel_cup.jpg", "cr-05_cups_06_tiramisu_cup.jpg", "cr-05_cups_07_despacito_oreo_cup.jpg", "cr-05_cups_08_despacito_caramel_cup.jpg", "cr-05_cups_09_crunchy_cake_cup.jpg", "cr-05_cups_10_om_ali_cup.jpg", "cr-05_cups_11_cookie_cup.jpg", "cr-05_cups_12_babas_cup.jpg", "cr-06_mini_cake_01_mini_cake_roche.jpg", "cr-06_mini_cake_02_mini_cake_flutes.jpg", "cr-06_mini_cake_03_mini_cake_galaxy.jpg", "cr-06_mini_cake_04_mini_cake_kinder.jpg", "cr-06_mini_cake_05_mini_cake_kitkat.jpg", "cr-06_mini_cake_06_mini_cake_coffee.jpg", "cr-06_mini_cake_07_mini_cake_mango.jpg", "cr-06_mini_cake_08_mini_cake_nutella_with_hazelnuts.jpg", "cr-06_mini_cake_09_mini_cake_red_velvet.jpg", "cr-07_mini_cheesecake_01_mini_cheesecake_pistachio.jpg", "cr-07_mini_cheesecake_02_mini_cheesecake_nutella.jpg", "cr-07_mini_cheesecake_03_mini_cheesecake_caramel.jpg", "cr-07_mini_cheesecake_04_mini_cheesecake_raspberry.jpg", "cr-07_mini_cheesecake_05_mini_cheesecake_blueberry.jpg", "cr-08_can_cake_01_can_cake_nutella.jpg", "cr-08_can_cake_02_can_cake_raspberry.jpg", "cr-08_can_cake_03_can_cake_kinder.jpg", "cr-08_can_cake_04_can_cake_red_velvet.jpg", "cr-08_can_cake_05_ice_cream_can_strawberry.jpg", "cr-08_can_cake_06_ice_cream_can_vanilla.jpg", "cr-08_can_cake_07_ice_cream_can_nutella.jpg", "cr-08_can_cake_08_ice_cream_can_mango.jpg", "cr-08_can_cake_09_dot_cake_nutella.jpg", "cr-08_can_cake_10_dot_cake_kinder.jpg", "cr-08_can_cake_11_dot_cake_red_velvet.jpg", "cr-08_can_cake_12_dot_cake_vanilla.jpg", "cr-09_torte_01_half_chocolate_half_fruit_torte_24_cm.jpg", "cr-09_torte_02_four_season_torte_24_cm.jpg", "cr-09_torte_03_half_roche_half_kinder_torte_22_cm.jpg", "cr-09_torte_04_black_forest_torte_22_cm.jpg", "cr-09_torte_05_galaxy_torte_22_cm.jpg", "cr-09_torte_06_kinder_torte_22_cm.jpg", "cr-09_torte_07_heart_torte_22_cm.jpg", "cr-09_torte_08_mango_torte_22_cm.jpg", "cr-09_torte_09_cookie_cake_22_cm.jpg", "cr-09_torte_10_nutella_with_hazelnuts_torte_22_cm.jpg", "cr-09_torte_11_half_chocolate_half_fruit_torte_20x20_cm.jpg", "cr-09_torte_12_milk_chocolate_torte_20x20_cm.jpg", "cr-09_torte_13_ferro_roche_torte_18_cm.jpg", "cr-09_torte_14_choco_lover_torte_18_cm.jpg", "cr-09_torte_15_caramel_torte_18_cm.jpg", "cr-t-01_bakery_01_plain_croissant.jpg", "cr-t-01_bakery_02_nutella_croissant.jpg", "cr-t-01_bakery_03_nutella_brownie_stick.jpg", "cr-t-01_bakery_04_nutella_molten_cake.jpg", "cr-t-01_bakery_05_mini_donuts_box.jpg", "cr-t-01_bakery_06_mini_cinnamon_box.jpg", "cr-t-01_bakery_07_mini_brownies_box.jpg", "cr-t-01_bakery_08_mini_sandwiches_box.jpg", "cr-t-01_bakery_09_mini_croissant_box.jpg", "cr-t-01_bakery_10_mini_pizza_box.jpg", "cr-t-01_bakery_11_baton_sale_box.jpg", "cr-t-01_bakery_12_crissina_with_sesame_box.jpg", "cr-t-01_bakery_13_crissina_with_honey_box.jpg", "cr-t-01_bakery_14_rumi_croissant.jpg", "cr-t-01_bakery_15_vita_croissant.jpg", "cr-t-01_bakery_16_vita_pate.jpg", "cr-t-01_bakery_17_rumi_pate.jpg", "cr-t-01_bakery_18_caramel_brownie_stick.jpg", "cr-t-01_bakery_19_lotus_brownie_stick.jpg", "cr-t-01_bakery_20_vegetable_pizza_piece.jpg", "cr-t-02_kahk_biscuits_01_kahk_plain.jpg", "cr-t-02_kahk_biscuits_02_chocolate_biscuits.jpg", "cr-t-02_kahk_biscuits_03_vanilla_biscuits.jpg", "cr-t-02_kahk_biscuits_04_sable.jpg", "cr-t-02_kahk_biscuits_05_petit_fours.jpg", "cr-t-02_kahk_biscuits_06_mix_box_x_large.jpg", "cr-t-02_kahk_biscuits_07_mix_box_large.jpg", "cr-t-02_kahk_biscuits_08_ghorayeba.jpg", "cr-t-02_kahk_biscuits_09_kahk_pocket_pistachio.jpg", "cr-t-02_kahk_biscuits_10_kahk_pocket_chocolate.jpg", "cr-t-02_kahk_biscuits_11_kahk_pocket_lotus.jpg", "cr-t-02_kahk_biscuits_12_kahk_malban.jpg", "cr-t-02_kahk_biscuits_13_kahk_agwa.jpg", "cr-t-02_kahk_biscuits_14_coconut_biscuits.jpg", "cr-t-02_kahk_biscuits_15_kahk_nut.jpg", "cr-t-02_kahk_biscuits_16_orange_biscuits.jpg", "cr-t-02_kahk_biscuits_17_khak_agameya_goz.jpg", "cr-t-02_kahk_biscuits_18_maamoul_malban.jpg", "cr-t-02_kahk_biscuits_19_maamoul_agwa.jpg", "cr-t-02_kahk_biscuits_20_plain_minin.jpg", "cr-t-02_kahk_biscuits_21_ajwa_minin.jpg", "cr-t-02_kahk_biscuits_22_cookies.jpg", "cr-t-02_kahk_biscuits_23_plain_qurs.jpg", "cr-t-03_oriental_sweets_01_plain_basbousa.jpg", "cr-t-03_oriental_sweets_02_nammoura.jpg", "cr-t-03_oriental_sweets_03_warbat_with_nuts.jpg", "cr-t-03_oriental_sweets_04_nutella_konafa_asawer.jpg", "cr-t-03_oriental_sweets_05_lotus_konafa_asawer.jpg", "cr-t-03_oriental_sweets_06_baklawa_with_nuts.jpg", "cr-t-03_oriental_sweets_07_oriental_sweets_small_box.jpg", "cr-t-03_oriental_sweets_08_oriental_sweets_medium_box.jpg", "cr-t-03_oriental_sweets_09_oriental_sweets_large.jpg", "cr-t-03_oriental_sweets_10_metdala_caramel_medium.jpg", "cr-t-03_oriental_sweets_11_cream_filled_balah_el_sham_box_21_pcs.jpg", "cr-t-03_oriental_sweets_12_plain_balah_el_sham_box_25_pcs.jpg", "cr-t-03_oriental_sweets_13_basbousa_with_nuts.jpg", "cr-t-03_oriental_sweets_14_konafa_with_nutella.jpg", "cr-t-03_oriental_sweets_15_harissa_with_nuts.jpg", "cr-t-03_oriental_sweets_16_konafa_with_mango.jpg", "cr-t-03_oriental_sweets_17_plain_harissa.jpg", "cr-t-03_oriental_sweets_18_konafa_with_nuts.jpg", "cr-t-03_oriental_sweets_19_warbat_with_cream.jpg", "cr-t-03_oriental_sweets_20_hijazi.jpg", "cr-t-04_western_01_nutella_eclair.jpg", "cr-t-04_western_02_caramel_eclair.jpg", "cr-t-04_western_03_pistachio_eclair.jpg", "cr-t-04_western_04_mille_feuille_nutella.jpg", "cr-t-04_western_05_mille_feuille_jam.jpg", "cr-t-04_western_06_mille_feuille_sucre.jpg", "cr-t-04_western_07_swiss_roll_chocolate.jpg", "cr-t-04_western_08_swiss_roll_caramel.jpg", "cr-t-04_western_09_swiss_roll_fruit.jpg", "cr-t-04_western_10_gateau_chocolate.jpg", "cr-t-04_western_11_gateau_mango.jpg", "cr-t-04_western_12_gateau_lemon.jpg", "cr-t-04_western_13_mini_eclair_box.jpg", "cr-t-04_western_14_cake_pops.jpg", "cr-t-04_western_15_cravella_fruite_box.jpg", "cr-t-04_western_16_mini_gateau_box.jpg", "cr-t-04_western_17_soiree_box.jpg", "cr-t-05_cups_01_nutella_bubbles_cup.jpg", "cr-t-05_cups_02_pistachio_bubbles_cup.jpg", "cr-t-05_cups_03_caramel_bubbles_cup.jpg", "cr-t-05_cups_04_trilecha_nutella_cup.jpg", "cr-t-05_cups_05_trilecha_caramel_cup.jpg", "cr-t-05_cups_06_tiramisu_cup.jpg", "cr-t-05_cups_07_despacito_oreo_cup.jpg", "cr-t-05_cups_08_despacito_caramel_cup.jpg", "cr-t-05_cups_09_crunchy_cake_cup.jpg", "cr-t-05_cups_10_om_ali_cup.jpg", "cr-t-05_cups_11_cookie_cup.jpg", "cr-t-05_cups_12_babas_cup.jpg", "cr-t-06_mini_cake_01_mini_cake_roche.jpg", "cr-t-06_mini_cake_02_mini_cake_flutes.jpg", "cr-t-06_mini_cake_03_mini_cake_galaxy.jpg", "cr-t-06_mini_cake_04_mini_cake_kinder.jpg", "cr-t-06_mini_cake_05_mini_cake_kitkat.jpg", "cr-t-06_mini_cake_06_mini_cake_coffee.jpg", "cr-t-06_mini_cake_07_mini_cake_mango.jpg", "cr-t-06_mini_cake_08_mini_cake_nutella_with_hazelnuts.jpg", "cr-t-06_mini_cake_09_mini_cake_red_velvet.jpg", "cr-t-07_mini_cheesecake_01_mini_cheesecake_pistachio.jpg", "cr-t-07_mini_cheesecake_02_mini_cheesecake_nutella.jpg", "cr-t-07_mini_cheesecake_03_mini_cheesecake_caramel.jpg", "cr-t-07_mini_cheesecake_04_mini_cheesecake_raspberry.jpg", "cr-t-07_mini_cheesecake_05_mini_cheesecake_blueberry.jpg", "cr-t-08_can_cake_01_can_cake_nutella.jpg", "cr-t-08_can_cake_02_can_cake_raspberry.jpg", "cr-t-08_can_cake_03_can_cake_kinder.jpg", "cr-t-08_can_cake_04_can_cake_red_velvet.jpg", "cr-t-08_can_cake_05_ice_cream_can_strawberry.jpg", "cr-t-08_can_cake_06_ice_cream_can_vanilla.jpg", "cr-t-08_can_cake_07_ice_cream_can_nutella.jpg", "cr-t-08_can_cake_08_ice_cream_can_mango.jpg", "cr-t-08_can_cake_09_dot_cake_nutella.jpg", "cr-t-08_can_cake_10_dot_cake_kinder.jpg", "cr-t-08_can_cake_11_dot_cake_red_velvet.jpg", "cr-t-08_can_cake_12_dot_cake_vanilla.jpg", "cr-t-09_torte_01_half_chocolate_half_fruit_torte_24_cm.jpg", "cr-t-09_torte_02_four_season_torte_24_cm.jpg", "cr-t-09_torte_03_half_roche_half_kinder_torte_22_cm.jpg", "cr-t-09_torte_04_black_forest_torte_22_cm.jpg", "cr-t-09_torte_05_galaxy_torte_22_cm.jpg", "cr-t-09_torte_06_kinder_torte_22_cm.jpg", "cr-t-09_torte_07_heart_torte_22_cm.jpg", "cr-t-09_torte_08_mango_torte_22_cm.jpg", "cr-t-09_torte_09_cookie_cake_22_cm.jpg", "cr-t-09_torte_10_nutella_with_hazelnuts_torte_22_cm.jpg", "cr-t-09_torte_11_half_chocolate_half_fruit_torte_20x20_cm.jpg", "cr-t-09_torte_12_milk_chocolate_torte_20x20_cm.jpg", "cr-t-09_torte_13_ferro_roche_torte_18_cm.jpg", "cr-t-09_torte_14_choco_lover_torte_18_cm.jpg", "cr-t-09_torte_15_caramel_torte_18_cm.jpg", "gu-01-margherita.jpg", "gu-02-veggie.jpg", "gu-03-mixed-cheese.jpg", "gu-04-blue-cheese.jpg", "gu-05-chicken-ranch.jpg", "gu-06-smoked-chicken-ranch.jpg", "gu-07-bbq-chicken.jpg", "gu-08-chicken-shawarma.jpg", "gu-09-crispy.jpg", "gu-10-buffalo-chicken.jpg", "gu-11-sea-food.jpg", "gu-12-shrimp.jpg", "gu-13-tuna-ranch.jpg", "gu-14-shrimp-ranch.jpg", "gu-15-sea-ranch.jpg", "gu-16-smoked-salmon.jpg", "gu-17-pepperoni.jpg", "gu-18-sausage.jpg", "gu-19-pastrami.jpg", "gu-20-oriental-mix.jpg", "gu-21-super-gusto.jpg", "gu-22-beef-shawarma.jpg", "gu-23-four-seasons-chicken.jpg", "gu-24-four-seasons-meat.jpg", "gu-25-four-seasons.jpg", "gc-t-v6_bubbles_pistachio.jpg"];
var FONT_CSS=[
 "https://fonts.googleapis.com/css2?family=Anton&family=Cairo:wght@400;600;700;800&family=Cinzel:wght@500;700&family=Lalezar&family=Manrope:wght@400;600;700&display=swap",
 "https://fonts.googleapis.com/css2?family=Anton&family=Yellowtail&family=Cairo:wght@400;600;700;800&family=Cinzel:wght@500;700&family=Lalezar&family=Manrope:wght@400;600;700&display=swap",
 "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Playfair+Display:wght@500;600;700&family=Manrope:wght@400;600;700&display=swap",
 "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Reem+Kufi:wght@500;600;700&family=Cairo:wght@400;600;700;800&family=Manrope:wght@400;600;700&display=swap"
];

function abs(p){return new URL(p,self.registration.scope).href}
function pageKey(url){
  var u=new URL(url);u.search='';u.hash='';
  if(/\/$/.test(u.pathname))u.pathname+='index.html';
  return u.href;
}

self.addEventListener('install',function(e){
  e.waitUntil((async function(){
    var c=await caches.open(SHELL_CACHE);
    await Promise.all(SHELL.map(async function(p){
      var r=await fetch(abs(p),{cache:'reload'});
      if(!r.ok)throw new Error(p+' '+r.status);
      await c.put(abs(p),r);
    }));
    try{await cacheFonts()}catch(_){}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate',function(e){
  e.waitUntil((async function(){
    var ks=await caches.keys();
    await Promise.all(ks.filter(function(k){return k.indexOf('gr-')===0&&KEEP.indexOf(k)<0}).map(function(k){return caches.delete(k)}));
    await self.clients.claim();
  })());
});

/* Google Fonts: keep the CSS plus the Arabic + Latin files so text renders with the real fonts offline */
async function cacheFonts(){
  var fc=await caches.open(FONT_CACHE);
  for(var i=0;i<FONT_CSS.length;i++){
    var css=FONT_CSS[i];
    var r=await fetch(css,{mode:'cors',credentials:'omit'});
    if(!r.ok)continue;
    var txt=await r.clone().text();
    await fc.put(css,r);
    var re=/\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*\{[^}]*?url\((https:[^)]+)\)/g,m,urls=[];
    while((m=re.exec(txt))){if(m[1]==='arabic'||m[1]==='latin')urls.push(m[2])}
    await Promise.all(urls.map(async function(u){
      if(await fc.match(u))return;
      var fr=await fetch(u,{mode:'cors',credentials:'omit'});
      if(fr.ok)await fc.put(u,fr);
    }));
  }
}

async function fontFirst(req){
  var c=await caches.open(FONT_CACHE);
  var hit=await c.match(req.url,{ignoreVary:true});
  if(hit)return hit;
  try{
    var r=await fetch(req.url,{mode:'cors',credentials:'omit'});
    if(r&&r.ok)c.put(req.url,r.clone());
    return r;
  }catch(_){return Response.error()}
}

async function imgFirst(req){
  var hit=await caches.match(req,{ignoreSearch:true});
  if(hit)return hit;
  try{
    var r=await fetch(req);
    if(r&&r.ok){var c=await caches.open(IMG_CACHE);c.put(req,r.clone())}
    return r;
  }catch(_){return Response.error()}
}

async function pageResponse(e){
  var key=pageKey(e.request.url),c=await caches.open(SHELL_CACHE);
  var hit=(await c.match(key))||(await c.match(key+'.html'));
  var net=fetch(key,{cache:'no-cache'}).then(function(r){
    if(r&&r.ok&&r.type==='basic'&&!r.redirected)c.put(key,r.clone());
    return r;
  }).catch(function(){return null});
  if(hit){e.waitUntil(net);return hit}
  var r=await net;
  if(r)return r;
  return (await c.match(abs('index.html')))||Response.error();
}

async function staleRevalidate(e){
  var req=e.request,c=await caches.open(SHELL_CACHE);
  var hit=await c.match(req,{ignoreSearch:true});
  var net=fetch(req.url,{cache:'no-cache'}).then(function(r){
    if(r&&r.ok&&r.type==='basic')c.put(req.url,r.clone());
    return r;
  }).catch(function(){return null});
  if(hit){e.waitUntil(net);return hit}
  return (await net)||Response.error();
}

self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  if(url.hostname==='fonts.googleapis.com'||url.hostname==='fonts.gstatic.com'){e.respondWith(fontFirst(req));return}
  if(url.origin!==location.origin)return;               // maps, social links: untouched
  if(req.mode==='navigate'){e.respondWith(pageResponse(e));return}
  if(/\.(jpe?g|png|webp|svg)$/i.test(url.pathname)){e.respondWith(imgFirst(req));return}
  e.respondWith(staleRevalidate(e));
});

/* Background download of every menu photo so the full menu works offline */
async function warm(client){
  var c=await caches.open(IMG_CACHE);
  var have={};
  (await c.keys()).forEach(function(r){have[r.url.split('?')[0]]=1});
  var q=IMAGES.map(abs).filter(function(u){return !have[u]});
  var fetched=0,failed=0;
  async function worker(){
    while(q.length){
      var u=q.shift();
      try{var r=await fetch(u);if(r.ok){await c.put(u,r);fetched++}else failed++}
      catch(_){failed++;q.length=0}
    }
  }
  await Promise.all([worker(),worker(),worker(),worker()]);
  if(client)client.postMessage({type:'warm-done',fetched:fetched,failed:failed,total:IMAGES.length});
}
self.addEventListener('message',function(e){
  if(e.data==='warm')e.waitUntil(warm(e.source));
});
