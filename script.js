const M=[
["افطار","Breakfast","افطار شرقي كامل (+ شاي أو قهوة)|Full Oriental Breakfast (+ tea or coffee)|440"],
["مقبلات","Appetizers","سمبوسك بالجبنة (4 قطع)|Cheese Sambosak (4 pieces)|120;سمبوسك باللحمة (4 قطع)|Meat Sambosak (4 pieces)|190;ممبار شرقي|Egyptian Stuffed Sausage|220;رقاق باللحمة|Egyptian Meat Pie|280"],
["شوربة","Soups","شوربة تاشي|Tache Soup|180;شوربة عدس|Lentil Soup|180;شوربة طماطم|Tomato Soup|180;شوربة خضار|Vegetable Soup|180;كريمة فراخ ومشروم|Mushroom & Chicken Soup|240"],
["سلطات","Salads","سلطة بلدي|Oriental Salad|90;سلطة بابا غانوج|Baba Ghanoush|90;سلطة طحينة|Tahina Dip|90;بتنجان مخلل|Pickled Eggplant|90;فتوش|Fattoush|270;سلطة جرجير|Rocca Salad|170;سلطة يوناني|Greek Salad|270;سلطة السيزر|Caesar Salad|270"],
["أطباق رئيسية","Main dishes","½ فرخة مشوية|½ Grilled Chicken|440;شيش طاووق|Shish Tawook|390;بيف فيليه 250 جم (صوص مشروم أو فلفل)|Beef Fillet 250g (mushroom or pepper sauce)|660;½ بطة|½ Duck|520;حمام محشي|Stuffed Pigeon|590;أرز معمر بالبط|Egyptian Risotto with Duck|590;أرز معمر بالحمام|Egyptian Risotto with Pigeon|590;بيف ستروجانوف|Beef Stroganoff|490;كباب حلة|Stewed Beef|550"],
["طواجن","Casseroles","طاجن ملوخية|Molokhia|100;طاجن خضار مشكل|Mixed Vegetables|100;طاجن بامية|Okra Casserole|100;طاجن بطاطس|Potato Casserole|100"],
["مكرونة","Pasta","مكرونة بصوص أحمر|Pasta Red Sauce|280;إسباجيتي بولونيز|Spaghetti Bolognese|390;مكرونة وايت صوص بالفراخ والمشروم|Pasta White Sauce with Chicken & Mushroom|390;نجرسكو|Negresco|390"],
["حلو","Dessert","أم علي|Om Ali|325;أرز بلبن|Rice Pudding|140"],
["أطفال","Kids menu","ناجتس فراخ مع بطاطس|Chicken Nuggets & Fries|350;فراخ بانيه مع بطاطس|Chicken Panne & Fries|350;¼ فرخة مشوية مع بطاطس|¼ Grilled Chicken & Fries|330;¼ بطة بالبطاطس|¼ Duck & Fries|390;بطاطس مقلية|French Fries|120"],
["مشروبات","Drinks","شاي، شاي أخضر، ينسون|Black Tea, Green Tea, Anise|40;شاي باللبن|Tea with Milk|60;قهوة تركي|Turkish Coffee|45;اسبرسو|Espresso|70;اسبرسو دبل|Double Espresso|85;كابتشينو|Cappuccino|90;شوكولاتة ساخنة|Hot Chocolate|90;قهوة أمريكي|American Coffee|90;نسكافيه باللبن|Nescafe with Milk|65;مشروبات غازية|Soft Drink|40;ريدبول|Redbull|120;مياه صغيرة|Water (small)|20;مياه كبيرة|Water (large)|30"],
["عصائر فريش","Fresh juice","كركديه، سوبيا|Hibiscus, Sobia|60;ليمون بالنعناع|Lemon with Mint|70;جوافة، مانجو، فراولة|Guava, Mango, Strawberry|90;برتقال|Orange|80"],
["شيشة","Shisha","ليمون نعناع، علكة، مستكة، شمام|Lemon Mint, Gum, Mastic, Cantaloupe|250"]];
const $=id=>document.getElementById(id);let en=0,cart={};
const all=M.flatMap(s=>s[2].split(';').map(x=>x.split('|')));
const row=x=>{const k=all.findIndex(y=>y[0]===x[0]),c=cart[k];return `<span class="act">${c?`<button data-k="${k}" data-d="-1" aria-label="${en?'Remove':'شيل'} ${x[en]}">−</button>${c}`:''}<button data-k="${k}" data-d="1" aria-label="${en?'Add':'ضيف'} ${x[en]}">+</button></span>`};
function order(){
const ks=Object.keys(cart),sub=ks.reduce((t,k)=>t+all[k][2]*cart[k],0),count=ks.reduce((t,k)=>t+cart[k],0);
$('order').hidden=!ks.length;
$('sum').textContent=(en?`My order (${count}): ${(sub*1.12).toFixed(2)} EGP incl. service`:`طلبي (${count}): ${(sub*1.12).toFixed(2)} جنيه بالخدمة`);
$('items').innerHTML=ks.map(k=>`<li><span>${all[k][en]}<small>${cart[k]} × ${all[k][2]}</small></span>${row(all[k])}</li>`).join('');
$('clear').textContent=en?'Clear order':'امسح الطلب';
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t)return;const k=t.dataset.k;cart[k]=(cart[k]||0)+ +t.dataset.d;if(!cart[k])delete cart[k];draw()});
$('clear').onclick=()=>{cart={};draw()};
const G=[['الأكل','Mains',[4,5,6,8]],['المقبلات','Starters',[1,2,3]],['فطار وحلو','Breakfast & sweets',[0,7]],['مشروبات','Drinks',[9,10,11]]];let g=0;
function draw(){
const q=$('q').value.trim().toLowerCase(),norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه');
let h='';
(q?M.map((_,i)=>i):G[g][2]).forEach(i=>{const [a,e,list]=M[i];
const rows=list.split(';').map(x=>x.split('|')).filter(x=>norm(a+e+x[0]+x[1]).includes(norm(q)));
if(!rows.length)return;
h+=`<section id="s${i}"><h2>${en?e:a}</h2><ul>${rows.map(x=>`<li><span>${x[en]}<small dir="auto">${x[1-en]}</small></span><b>${x[2]}</b>${row(x)}</li>`).join('')}</ul></section>`});
$('menu').innerHTML=h||`<p style="padding:32px 0">${en?'No dish matches. Try another word.':'مفيش صنف بالاسم ده. جرّب كلمة تانية.'}</p>`;
$('nav').innerHTML=G.map((x,j)=>`<button data-g="${j}" aria-pressed="${!q&&j===g}">${x[en]}</button>`).join('');order();
document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';
$('lang').textContent=en?'عربي':'English';
$('q').placeholder=en?'Search the menu':'دوّر على أكلة';$('q').setAttribute('aria-label',$('q').placeholder);
$('fee').textContent=en?'Prices in EGP. A 12% service fee is added.':'الأسعار بالجنيه، وبيتضاف عليها 12% خدمة.';
}
$('nav').onclick=e=>{const t=e.target.closest('[data-g]');if(!t)return;g=+t.dataset.g;$('q').value='';draw();$('menu').scrollIntoView();scrollBy(0,-140)};
$('q').oninput=draw;$('lang').onclick=()=>{en=1-en;draw()};draw();
