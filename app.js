'use strict';

const icons = {
pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
bag:'<path d="M5 7h14l1 14H4L5 7Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
cup:'<path d="M4 9h13v6a6.5 6.5 0 0 1-13 0V9Z"/><path d="M17 10h2a3 3 0 0 1 0 6h-2M3 22h15M7 2v3m5-3v3"/>',
menu:'<path d="M4 5h16M4 12h16M4 19h16"/><circle cx="8" cy="5" r="1.5" fill="currentColor" stroke="none"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>',
search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
close:'<path d="m6 6 12 12M6 18 18 6"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
minus:'<path d="M5 12h14"/>',
heart:'<path d="M20.5 4.9a5.4 5.4 0 0 0-7.6 0l-.9.9-.9-.9a5.4 5.4 0 0 0-7.6 7.6L12 21l8.5-8.5a5.4 5.4 0 0 0 0-7.6Z"/>',
star:'<path d="m12 2 3 6.1 6.7 1-4.9 4.8 1.2 6.7-6-3.2-6 3.2 1.2-6.7L2.3 9.1l6.7-1L12 2Z"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
chevron:'<path d="m6 9 6 6 6-6"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
phone:'<path d="m7 3 3 5-2 2a15 15 0 0 0 6 6l2-2 5 3-1 4c-10 1-18-7-17-17l4-1Z"/>',
instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
delivery:'<path d="M3 5h12v12H3V5Zm12 5h4l3 4v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
check:'<path d="m5 12 4 4L19 6"/>',
copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V3H3v13h5"/>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
food:'<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18m13 0V3c-5 2-6 9 0 9"/>',
cake:'<path d="M3 12h18v9H3v-9Zm0 3q3 4 6 0 3 4 6 0 3 4 6 0M6 12V8h12v4M12 8V5m0-1q-2-2 0-3 2 1 0 3Z"/>',
whatsapp:'<path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5Z"/><path d="m9 7-2 2c1 4 3 6 7 7l2-2-3-2-1 1-2-2 1-1-2-3Z"/>'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.food}</svg>`;
const escapeHtml = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = s => document.querySelector(s);
function hydrateIcons(root=document) { root.querySelectorAll('[data-icon]').forEach(n => { n.innerHTML=icon(n.dataset.icon); }); }
function readStorage(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
function saveStorage(key, value) { try { localStorage.setItem(key,JSON.stringify(value)); } catch {} }

const strings = {
ru:{menu:'Меню',about:'О кофейне',contacts:'Контакты',city:'Жезказган',myOrder:'Мой заказ',hero:'Маленькие радости.<br><em>Большая любовь.</em>',heroDesc:'К первому глотку кофе, неспешным завтракам и встречам, которые хочется продлить.',viewMenu:'Смотреть меню',meet:'Давайте знакомиться',addressShort:'Омарова, 7/1 · Жезказган',sticker:'Вкусно быть<br>вместе',menuEyebrow:'ВЫБИРАЙТЕ ПО НАСТРОЕНИЮ',ourMenu:'Наше меню',menuIntro:'От утреннего капучино<br>до вашего любимого ужина.',categories:'КАТЕГОРИИ',sideNote:'Для хорошего дня всегда найдётся повод.',sortLabel:'Сортировка',allDishes:'Посмотреть всё меню',priceNote:'Цены и наличие могут меняться. Пожалуйста, уточняйте у официанта.',coffeeMoment:'Время для вашего кофе.',coffeeDesc:'Классика, которую хочется повторить.',chooseCoffee:'Выбрать кофе',seeYou:'ДО ВСТРЕЧИ В DISCOVERY',contactTitle:'Ваше любимое место.<br><em>Совсем рядом.</em>',contactDesc:'Заходите за кофе. Оставайтесь ради атмосферы.',delivery:'Доставка Wolt',findUs:'Ждём вас по адресу',address:'Жезказган, улица Омарова, 7/1',directions:'Как добраться',hoursLabel:'Режим работы',hours:'Пн–Сб 08:00–00:00 · Вс 10:00–00:00',callUs:'Будем рады вашему звонку',menuInfo:'Информация о меню',review:'Оставить отзыв',allMenu:'Всё меню',kitchen:'Кухня',drinks:'Кофе и напитки',desserts:'Десерты',popular:'Популярное',favorites:'Избранное',searchPlaceholder:'Найти что-нибудь вкусное',popularCaption:'Блюда, к которым хочется возвращаться',results:'Найдено',sortPopular:'По популярности',sortAsc:'Сначала дешевле',sortDesc:'Сначала дороже',sortName:'По названию',loved:'Любят гости',add:'Добавить',addToOrder:'Добавить к заказу',added:'Добавлено в ваш заказ',addedFav:'Добавлено в избранное',removedFav:'Удалено из избранного',addFav:'В избранное',removeFav:'Удалить из избранного',nothingFound:'Пока ничего не нашлось',trySearch:'Попробуйте другое название или посмотрите всё меню.',emptyFavorites:'Здесь будут ваши любимые блюда',favoriteHint:'Нажмите на сердечко в карточке блюда, чтобы сохранить его.',resetSearch:'Сбросить поиск',portions:'Количество',volume:'Объём',addons:'Добавить к кофе',wish:'Пожелания к блюду',wishPlaceholder:'Например, без лука',allergy:'Если у вас есть пищевая аллергия, сообщите об этом официанту.',yourOrder:'Ваш заказ',orderCaption:'Выберите любимое. Мы посчитаем всё за вас.',emptyCart:'Что-нибудь вкусное?',emptyCartHint:'Ваша корзина пока пуста. Самое время заглянуть в меню.',backMenu:'Вернуться в меню',remove:'Удалить',decrease:'Уменьшить количество',increase:'Увеличить количество',total:'Итого',table:'Номер столика',tablePlaceholder:'Не указан',showWaiter:'Показать официанту',cartHint:'Покажите заказ официанту. Отправка и оплата на сайте не выполняются.',readyOrder:'Покажите этот экран официанту',receiptHint:'Официант уточнит наличие блюд и примет заказ.',copy:'Скопировать',save:'Сохранить',copied:'Заказ скопирован',copyFailed:'Не удалось скопировать. Сохраните заказ файлом.',receiptDisclaimer:'Это список выбранных блюд. Заказ ещё не передан заведению.',aboutTitle:'Немного кофе.<br>Много тёплых встреч.',aboutBody:'Discovery Coffee — кофейня в Жезказгане. Здесь встречаются кофе, завтраки, разнообразная кухня и десерты собственной кондитерской.',aboutSecond:'Выбирайте любимое в меню, собирайте заказ и показывайте его официанту. Доставку можно оформить на Wolt, а вопросы о бронировании — задать по телефону или в WhatsApp.',whatsapp:'Написать в WhatsApp',sourceTitle:'О нашем меню',sourceBody:'Блюда, цены и фотографии взяты из открытого меню Discovery Coffee на Wolt. Контакты и график работы сверены с Instagram и 2ГИС 28 ноября 2026 года.',sourceNote:'Цены на доставку могут отличаться от цен в кофейне. Перед заказом уточняйте актуальное наличие, состав и стоимость у сотрудников. Права на бренд и фотографии принадлежат их владельцам.',sourceLinks:'Источники',close:'Закрыть',open:'Открыто до 00:00',closed:'Сейчас закрыто',at:'в',comment:'Пожелания',loadError:'Не удалось загрузить меню',reload:'Обновить страницу',items:'позиций',allCategory:'Все блюда',noPhoto:'Фото скоро появится'},
kk:{menu:'Мәзір',about:'Кофехана туралы',contacts:'Байланыс',city:'Жезқазған',myOrder:'Тапсырысым',hero:'Кішкентай қуаныштар.<br><em>Үлкен сүйіспеншілік.</em>',heroDesc:'Кофенің алғашқы жұтымы, асықпай ішкен таңғы ас және ұзаққа созғың келетін кездесулер.',viewMenu:'Мәзірді қарау',meet:'Таныс болайық',addressShort:'Омаров, 7/1 · Жезқазған',sticker:'Бірге болған<br>дәмдірек',menuEyebrow:'КӨҢІЛ КҮЙІҢІЗГЕ САЙ ТАҢДАҢЫЗ',ourMenu:'Біздің мәзір',menuIntro:'Таңғы капучинодан<br>сүйікті кешкі асыңызға дейін.',categories:'САНАТТАР',sideNote:'Жақсы күнге себеп әрқашан табылады.',sortLabel:'Сұрыптау',allDishes:'Толық мәзірді қарау',priceNote:'Бағалар мен тағамдардың бар-жоғы өзгеруі мүмкін. Даяшыдан нақтылаңыз.',coffeeMoment:'Кофе ішетін уақыт.',coffeeDesc:'Қайта оралғың келетін классика.',chooseCoffee:'Кофе таңдау',seeYou:'DISCOVERY-ДЕ КЕЗДЕСКЕНШЕ',contactTitle:'Сүйікті орныңыз.<br><em>Дәл жаныңызда.</em>',contactDesc:'Кофеге келіңіз. Жайлы атмосферада қалыңыз.',delivery:'Wolt жеткізуі',findUs:'Біз сізді күтеміз',address:'Жезқазған, Омаров көшесі, 7/1',directions:'Қалай жетуге болады',hoursLabel:'Жұмыс уақыты',hours:'Дс–Сб 08:00–00:00 · Жс 10:00–00:00',callUs:'Қоңырауыңызды күтеміз',menuInfo:'Мәзір туралы ақпарат',review:'Пікір қалдыру',allMenu:'Толық мәзір',kitchen:'Тағамдар',drinks:'Кофе және сусындар',desserts:'Десерттер',popular:'Танымал',favorites:'Таңдаулылар',searchPlaceholder:'Дәмді бірдеңе іздеу',popularCaption:'Қайтадан дәмін татқыңыз келетін тағамдар',results:'Табылды',sortPopular:'Танымалдығы бойынша',sortAsc:'Алдымен арзанырақ',sortDesc:'Алдымен қымбатырақ',sortName:'Атауы бойынша',loved:'Қонақтар таңдауы',add:'Қосу',addToOrder:'Тапсырысқа қосу',added:'Тапсырысыңызға қосылды',addedFav:'Таңдаулыларға қосылды',removedFav:'Таңдаулылардан өшірілді',addFav:'Таңдаулыларға қосу',removeFav:'Таңдаулылардан өшіру',portions:'Саны',volume:'Көлемі',addons:'Кофеге қосу',wish:'Тағамға қатысты тілектер',wishPlaceholder:'Мысалы, пиязсыз',allergy:'Тағамдық аллергияңыз болса, даяшыға хабарлаңыз.',yourOrder:'Тапсырысыңыз',orderCaption:'Сүйіктіңізді таңдаңыз. Барлығын есептеп береміз.',emptyCart:'Дәмді бірдеңе таңдаймыз ба?',emptyCartHint:'Себетіңіз әзірге бос. Мәзірге көз жүгіртіңіз.',backMenu:'Мәзірге оралу',remove:'Өшіру',decrease:'Санын азайту',increase:'Санын көбейту',total:'Барлығы',table:'Үстел нөмірі',tablePlaceholder:'Көрсетілмеген',showWaiter:'Даяшыға көрсету',cartHint:'Тапсырысты даяшыға көрсетіңіз. Сайтта жіберу және төлеу орындалмайды.',readyOrder:'Осы экранды даяшыға көрсетіңіз',receiptHint:'Даяшы тағамдардың бар-жоғын нақтылап, тапсырысты қабылдайды.',copy:'Көшіру',save:'Сақтау',copied:'Тапсырыс көшірілді',copyFailed:'Көшіру мүмкін болмады. Тапсырысты файл ретінде сақтаңыз.',receiptDisclaimer:'Бұл — таңдалған тағамдар тізімі. Тапсырыс кофеханаға әлі жіберілген жоқ.',nothingFound:'Әзірге ештеңе табылмады',trySearch:'Басқа атаумен іздеңіз немесе толық мәзірді қараңыз.',emptyFavorites:'Сүйікті тағамдарыңыз осында болады',favoriteHint:'Сақтау үшін тағам карточкасындағы жүрекшені басыңыз.',resetSearch:'Іздеуді тазарту',aboutTitle:'Бір кесе кофе.<br>Көптеген жылы кездесулер.',aboutBody:'Discovery Coffee — Жезқазғандағы кофехана. Мұнда кофе, таңғы ас, түрлі тағамдар және өз кондитерлік цехының десерттері тоғысады.',aboutSecond:'Мәзірден сүйікті тағамдарыңызды таңдап, тапсырысты даяшыға көрсетіңіз. Жеткізуді Wolt арқылы рәсімдеуге, ал үстел брондау туралы телефон немесе WhatsApp арқылы сұрауға болады.',whatsapp:'WhatsApp-қа жазу',sourceTitle:'Мәзір туралы',sourceBody:'Тағамдар, бағалар мен фотосуреттер Discovery Coffee-дің Wolt-тағы ашық мәзірінен алынды. Байланыс деректері мен жұмыс уақыты Instagram және 2ГИС арқылы 2026 жылғы 28 қарашада тексерілді.',sourceNote:'Жеткізу бағалары кофеханадағы бағалардан өзгеше болуы мүмкін. Тапсырыс берер алдында тағамның бар-жоғын, құрамын және бағасын қызметкерлерден нақтылаңыз. Бренд пен фотосуреттерге құқықтар олардың иелеріне тиесілі.',sourceLinks:'Дереккөздер',close:'Жабу',open:'00:00-ге дейін ашық',closed:'Қазір жабық',at:'',comment:'Тілектер',loadError:'Мәзірді жүктеу мүмкін болмады',reload:'Бетті жаңарту',items:'атау',allCategory:'Барлық тағамдар',noPhoto:'Фотосурет әзірге жоқ'}
};

let lang=readStorage('dc-language','ru'); if(!strings[lang])lang='ru';
let data, byId={}, categories=[], kz={items:{},categories:{}};
let state={mode:'all',category:'popular',query:'',sort:'popular'};
const storedFavorites=readStorage('dc-favorites',[]);
let favorites=new Set(Array.isArray(storedFavorites)?storedFavorites.filter(x=>typeof x==='string'):[]);
let cart=[]; let detail={}; let toastTimer; let receiptTime;
const t = key => strings[lang][key] || strings.ru[key] || key;
const nameOf = item => lang==='kk' ? kz.items[item.id]?.name||item.name : item.name;
const titleCase = s => s.charAt(0).toUpperCase()+s.slice(1).toLowerCase();
const categoryName = c => lang==='kk' ? kz.categories[c.id]||c.cleanName : c.cleanName;
const money = amount => Math.round(amount).toLocaleString('ru-RU')+' ₸';
const imageOf = item => item.local_image || 'assets/placeholder.svg';
const itemCategory = item => categories.find(c=>c.item_ids.includes(item.id));
const isCoffee = item => itemCategory(item)?.index===16 || itemCategory(item)?.index===18;
const isDrink = c => c.index>=16;
const isDessert = c => [9,10,11,12,13].includes(c.index);
const modeMatch = c => state.mode==='all'||(state.mode==='drinks'&&isDrink(c))||(state.mode==='desserts'&&isDessert(c))||(state.mode==='kitchen'&&!isDrink(c)&&!isDessert(c));
const availableItems = () => data.items.filter(i=>i.available!==false);
function quantityFor(id){return cart.filter(c=>c.id===id).reduce((a,c)=>a+c.qty,0);}
function linePrice(line){return (byId[line.id].price+line.extras.reduce((a,id)=>a+(byId[id]?.price||0),0))*line.qty;}
function totalPrice(){return cart.reduce((a,line)=>a+linePrice(line),0);}
function persistCart(){saveStorage('dc-cart',cart);updateCart();}
function notify(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').classList.add('visible');toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2300);}
function closeButton(){return `<button class="dialog-close" data-action="close" aria-label="${t('close')}">${icon('close')}</button>`;}
function openDialog(dialog){if(!dialog.open)dialog.showModal();}

function applyLanguage(){
  document.documentElement.lang=lang; $('#language').value=lang;
  $('.skip-link').textContent=lang==='ru'?'К меню':'Мәзірге өту';
  $('#clear-search').setAttribute('aria-label',lang==='ru'?'Очистить поиск':'Іздеуді тазарту');
  $('.main-nav').setAttribute('aria-label',lang==='ru'?'Основная навигация':'Негізгі навигация');
  $('.hero-visual>img').alt=lang==='ru'?'Блюда из меню Discovery Coffee':'Discovery Coffee мәзіріндегі тағамдар';
  document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t(n.dataset.t));
  document.querySelectorAll('[data-t-html]').forEach(n=>n.innerHTML=t(n.dataset.tHtml));
  $('#search').placeholder=t('searchPlaceholder');$('#search').setAttribute('aria-label',t('searchPlaceholder'));
  [...$('#sort').options].forEach((n,i)=>n.textContent=t(['sortPopular','sortAsc','sortDesc','sortName'][i]));
  const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Almaty',weekday:'short',hour:'numeric',hourCycle:'h23'}).formatToParts(new Date());
  const hour=Number(parts.find(p=>p.type==='hour').value),sunday=parts.find(p=>p.type==='weekday').value==='Sun';
  $('#open-label').textContent=t(hour>=(sunday?10:8)?'open':'closed');
  $('#year').textContent=new Date().getFullYear();
  if(data){renderModes();renderCategories();renderProducts();updateCart();}
}

function renderModes(){
  $('#mode-tabs').innerHTML=['all','kitchen','drinks','desserts'].map(key=>`<button class="${state.mode===key?'selected':''}" data-mode="${key}" aria-pressed="${state.mode===key}">${t(key==='all'?'allMenu':key)}</button>`).join('');
}

function categoryButton(id,label,count,whichIcon){
  return `<button class="category-button ${state.category===id?'selected':''}" data-category="${id}" aria-pressed="${state.category===id}"><span class="cat-name">${whichIcon?icon(whichIcon):''}${escapeHtml(label)}</span><small>${count}</small></button>`;
}

function renderCategories(){
  const visible=categories.filter(modeMatch);
  const special=categoryButton('popular',t('popular'),data.popular_ids.filter(id=>visible.some(c=>c.item_ids.includes(id))).length,'star')+categoryButton('all',t('allCategory'),new Set(visible.flatMap(c=>c.item_ids)).size,'grid')+categoryButton('favorites',t('favorites'),favorites.size,'heart');
  let side=special+'<div class="category-divider"></div>',mobile=special;
  const ordered=[...visible].sort((a,b)=>a.order-b.order);
  let lastGroup='';
  for(const c of ordered){
    const group=isDrink(c)?'drinks':isDessert(c)?'desserts':'kitchen';
    if(group!==lastGroup){side+=`<p class="category-group-label">${t(group).toUpperCase()}</p>`;lastGroup=group;}
    const btn=categoryButton(c.id,categoryName(c),c.item_ids.length);
    side+=btn;mobile+=btn;
  }
  $('#categories').innerHTML=side;$('#mobile-categories').innerHTML=mobile;
}

function visibleProducts(){
  let result=availableItems().filter(item=>{const c=itemCategory(item);return c&&modeMatch(c);});
  if(state.category==='favorites')result=result.filter(i=>favorites.has(i.id));
  else if(state.category==='popular')result=result.filter(i=>data.popular_ids.includes(i.id));
  else if(state.category!=='all')result=result.filter(i=>categories.find(c=>c.id===state.category)?.item_ids.includes(i.id));
  if(state.query){const q=state.query.trim().toLocaleLowerCase().replace(/ё/g,'е');result=result.filter(i=>[i.name,nameOf(i),i.description,categoryName(itemCategory(i))].join(' ').toLocaleLowerCase().replace(/ё/g,'е').includes(q));}
  return result.sort((a,b)=>state.sort==='price-asc'?a.price-b.price:state.sort==='price-desc'?b.price-a.price:state.sort==='name'?nameOf(a).localeCompare(nameOf(b),lang==='kk'?'kk':'ru'):(Number(b.popular)-Number(a.popular))||data.items.indexOf(a)-data.items.indexOf(b));
}

function descriptionOf(item){
  if(lang==='kk')return categoryName(itemCategory(item));
  const desc=(item.description||'').trim().replace(/\s+/g,' ');
  if(!desc||desc.toLowerCase()===item.name.toLowerCase()||desc.length<18)return categoryName(itemCategory(item));
  return desc;
}

function renderProducts(){
  const items=visibleProducts();
  const cat=categories.find(c=>c.id===state.category);
  const title=state.query?`${t('results')}: «${state.query}»`:cat?categoryName(cat):t(state.category==='all'?(state.mode==='all'?'allMenu':state.mode):state.category);
  $('#results-title').innerHTML=escapeHtml(title)+(state.category==='popular'&&!state.query?' <span class="sparkle">✳</span>':'');
  $('#results-caption').textContent=state.category==='popular'&&!state.query?t('popularCaption'):(lang==='ru'?`Позиций в меню: ${items.length}`:`Мәзірде ${items.length} атау`);
  $('#browse-all').hidden=state.category==='all'&&!state.query;
  $('#clear-search').hidden=!state.query;
  if(!items.length){
    const fav=state.category==='favorites'&&!state.query;
    $('#products').innerHTML=`<div class="empty-state"><i>${icon(fav?'heart':'search')}</i><h4>${t(fav?'emptyFavorites':'nothingFound')}</h4><p>${t(fav?'favoriteHint':'trySearch')}</p><button class="button outline" data-action="all">${t(fav?'allDishes':'resetSearch')}</button></div>`;return;
  }
  $('#products').innerHTML=items.map((item,index)=>{
    const name=escapeHtml(nameOf(item)),isFav=favorites.has(item.id),qty=quantityFor(item.id);
    return `<article class="product-card" data-product="${item.id}"><button class="favorite ${isFav?'is-favorite':''}" data-favorite="${item.id}" aria-label="${t(isFav?'removeFav':'addFav')}: ${name}" aria-pressed="${isFav}">${icon('heart')}</button><button class="product-photo" data-detail="${item.id}" aria-label="${name}"><img src="${imageOf(item)}" alt="${name}" loading="${index<6?'eager':'lazy'}" decoding="async">${item.popular?`<span class="product-badge">${icon('star')}${t('loved')}</span>`:''}</button><div class="product-body"><button class="product-name" data-detail="${item.id}">${name}</button><p class="product-description">${escapeHtml(descriptionOf(item))}</p><div class="product-bottom"><strong class="price">${money(item.price).replace(' ₸','<span>₸</span>')}</strong><button class="quick-add ${qty?'in-cart':''}" data-add="${item.id}" aria-label="${t('add')}: ${name}">${qty||icon('plus')}</button></div></div></article>`;
  }).join('');
}

function chooseCategory(id,scroll=false){
  state.category=id;state.query='';$('#search').value='';
  renderCategories();renderProducts();
  if(scroll)$('#menu').scrollIntoView({behavior:'smooth'});
}
function chooseMode(mode){state.mode=mode;state.category=mode==='all'?'popular':'all';state.query='';$('#search').value='';renderModes();renderCategories();renderProducts();}
function allMenu(){state.mode='all';renderModes();chooseCategory('all');}
function toggleFavorite(id){
  favorites.has(id)?favorites.delete(id):favorites.add(id);saveStorage('dc-favorites',[...favorites]);
  renderCategories();renderProducts();notify(t(favorites.has(id)?'addedFav':'removedFav'));
}

function getVariants(item){
  const base=item.name.replace(/\s*\(\d+\s*мл\.?\)/i,'').trim();
  return isCoffee(item)&&/\(\d+\s*мл/i.test(item.name)?data.items.filter(i=>i.name.replace(/\s*\(\d+\s*мл\.?\)/i,'').trim()===base).sort((a,b)=>a.price-b.price):[item];
}
function openDetail(id){detail={id,qty:1,extras:[],note:'',variants:getVariants(byId[id])};renderDetail();openDialog($('#product-dialog'));}
function renderDetail(){
  const item=byId[detail.id],variants=detail.variants;
  const addonItems=isCoffee(item)?categories.find(c=>c.index===17).item_ids.map(id=>byId[id]):[];
  const chosenPrice=item.price+detail.extras.reduce((sum,id)=>sum+byId[id].price,0);
  $('#product-dialog').innerHTML=closeButton()+`<div class="product-detail"><div class="detail-image"><img src="${imageOf(item)}" alt="${escapeHtml(nameOf(item))}"></div><div class="detail-content"><p class="eyebrow">${escapeHtml(categoryName(itemCategory(item))).toUpperCase()}</p><h2>${escapeHtml(nameOf(item))}</h2><p class="detail-description">${escapeHtml(descriptionOf(item))}</p>${variants.length>1?`<label class="detail-section-title">${t('volume')}</label><div class="variant-options">${variants.map(v=>`<button class="${v.id===detail.id?'selected':''}" data-variant="${v.id}" aria-pressed="${v.id===detail.id}">${escapeHtml(v.name.match(/\((.+)\)/)?.[1]||nameOf(v))}</button>`).join('')}</div>`:''}${addonItems.length?`<span class="detail-section-title">${t('addons')}</span><div class="addon-list">${addonItems.map(a=>`<label><input type="checkbox" data-addon="${a.id}" ${detail.extras.includes(a.id)?'checked':''}>${escapeHtml(nameOf(a))}<span>+${money(a.price)}</span></label>`).join('')}</div>`:''}<label for="dish-note" class="detail-section-title">${t('wish')}</label><textarea id="dish-note" maxlength="250" placeholder="${t('wishPlaceholder')}" rows="2">${escapeHtml(detail.note)}</textarea><div class="detail-footer"><div class="quantity"><button data-detail-qty="-1" aria-label="${t('decrease')}" ${detail.qty<=1?'disabled':''}>${icon('minus')}</button><strong>${detail.qty}</strong><button data-detail-qty="1" aria-label="${t('increase')}" ${detail.qty>=99?'disabled':''}>${icon('plus')}</button></div><button class="button dark" data-action="add-detail">${t('add')} · ${money(chosenPrice*detail.qty)}</button></div><p class="allergy-note">${t('allergy')}</p></div></div>`;
}
function addToCart(id,qty=1,extras=[],note=''){
  const key=JSON.stringify([id,[...extras].sort(),note.trim()]);
  const existing=cart.find(line=>line.key===key);
  if(existing)existing.qty=Math.min(99,existing.qty+qty);else cart.push({id,qty,extras:[...extras],note:note.trim(),key});
  persistCart();renderProducts();if($('#cart-dialog').open)renderCart();notify(t('added'));
}
function updateCart(){
  const count=cart.reduce((a,c)=>a+c.qty,0);
  $('#cart-count').textContent=count;$('#mobile-cart-count').textContent=count;$('#mobile-cart-total').textContent=money(totalPrice());$('#mobile-cart').hidden=!count;
}
function quantityMarkup(line,index){return `<div class="quantity"><button data-cart-qty="-1" data-line="${index}" aria-label="${t('decrease')}: ${escapeHtml(nameOf(byId[line.id]))}">${icon('minus')}</button><strong>${line.qty}</strong><button data-cart-qty="1" data-line="${index}" aria-label="${t('increase')}: ${escapeHtml(nameOf(byId[line.id]))}" ${line.qty>=99?'disabled':''}>${icon('plus')}</button></div>`;}
function recommendations(){
  const ids=[categories.find(c=>c.index===9)?.item_ids[0],categories.find(c=>c.index===12)?.item_ids[0],categories.find(c=>c.index===16)?.item_ids[2]].filter(id=>id&&byId[id]&&!cart.some(line=>line.id===id));
  if(!ids.length)return '';
  return `<div class="cart-recommendations"><h4>${lang==='ru'?'Добавить к заказу?':'Тапсырысқа қосамыз ба?'}</h4><div class="recommendations-row">${ids.map(id=>`<button class="recommendation" data-add="${id}" aria-label="${t('add')}: ${escapeHtml(nameOf(byId[id]))}"><img src="${imageOf(byId[id])}" alt=""><span>${escapeHtml(nameOf(byId[id]))}</span><strong>${money(byId[id].price)} ${icon('plus')}</strong></button>`).join('')}</div></div>`;
}
function renderCart(){
  $('#cart-dialog').innerHTML=`<div class="cart-shell">${closeButton()}<header class="cart-title"><h2>${t('yourOrder')}</h2><p>${t('orderCaption')}</p></header>${cart.length?`<div class="cart-items">${cart.map((line,index)=>`<article class="cart-item"><img src="${imageOf(byId[line.id])}" alt=""><div><div class="cart-item-title"><h3>${escapeHtml(nameOf(byId[line.id]))}</h3><button class="remove-item" data-remove="${index}" aria-label="${t('remove')}: ${escapeHtml(nameOf(byId[line.id]))}">${icon('close')}</button></div>${line.extras.length||line.note?`<p>${line.extras.map(id=>escapeHtml(nameOf(byId[id]))).join(', ')}${line.extras.length&&line.note?'<br>':''}${escapeHtml(line.note)}</p>`:''}<div class="cart-item-bottom">${quantityMarkup(line,index)}<strong class="price">${money(linePrice(line))}</strong></div></div></article>`).join('')}${recommendations()}</div><div class="cart-summary"><div class="table-row"><label for="table-number">${t('table')}</label><input class="field" id="table-number" type="text" inputmode="numeric" maxlength="8" placeholder="—" value="${escapeHtml(readStorage('dc-table',''))}"></div><div class="cart-total"><span>${t('total')}</span><strong>${money(totalPrice())}</strong></div><button class="button dark" data-action="receipt">${icon('check')}${t('showWaiter')}</button><p class="allergy-note">${t('cartHint')}</p></div>`:`<div class="cart-empty"><i>${icon('bag')}</i><h3>${t('emptyCart')}</h3><p>${t('emptyCartHint')}</p><button class="button dark" data-action="close">${t('backMenu')}</button></div>`}</div>`;
}
function openCart(){renderCart();openDialog($('#cart-dialog'));}

function receiptText(){
  const lines=['DISCOVERY COFFEE · '+t('city'),t('address'),receiptTime,t('table')+': '+(readStorage('dc-table','')||t('tablePlaceholder')),''];
  cart.forEach(line=>{lines.push(`${line.qty} × ${nameOf(byId[line.id])} — ${money(linePrice(line))}`);if(line.extras.length)lines.push('  + '+line.extras.map(id=>nameOf(byId[id])).join(', '));if(line.note)lines.push('  '+t('comment')+': '+line.note);});
  lines.push('',t('total')+': '+money(totalPrice()),'',t('receiptDisclaimer'));return lines.join('\n');
}
function showReceipt(){
  const tableInput=$('#table-number');const table=tableInput?tableInput.value.trim():readStorage('dc-table','');saveStorage('dc-table',table);
  $('#cart-dialog').close();receiptTime=new Date().toLocaleString(lang==='kk'?'kk-KZ':'ru-RU',{timeZone:'Asia/Almaty',dateStyle:'short',timeStyle:'short'});
  $('#receipt-dialog').innerHTML=closeButton()+`<div class="receipt-brand"><img src="assets/logo.webp" alt=""><h2>DISCOVERY COFFEE</h2><p>${t('city')} · ${t('addressShort').split(' · ')[0]}</p><p>${receiptTime}${table?` · ${t('table')} ${escapeHtml(table)}`:''}</p></div><h3>${t('yourOrder')}</h3><p class="receipt-hint">${t('readyOrder')}<br>${t('receiptHint')}</p><div class="receipt-lines">${cart.map(line=>`<div class="receipt-line"><div>${line.qty} × ${escapeHtml(nameOf(byId[line.id]))}${line.extras.length?`<small>+ ${line.extras.map(id=>escapeHtml(nameOf(byId[id]))).join(', ')}</small>`:''}${line.note?`<small>${escapeHtml(line.note)}</small>`:''}</div><span>${money(linePrice(line))}</span></div>`).join('')}</div><div class="cart-total"><span>${t('total')}</span><strong>${money(totalPrice())}</strong></div><div class="receipt-actions"><button class="button outline" data-action="copy-receipt">${icon('copy')}${t('copy')}</button><button class="button dark" data-action="save-receipt">${icon('download')}${t('save')}</button></div><p class="allergy-note">${t('receiptDisclaimer')}</p>`;
  openDialog($('#receipt-dialog'));
}

function showInfo(type){
  $('#info-dialog').innerHTML=closeButton()+(type==='sources'?`<p class="eyebrow">DISCOVERY COFFEE</p><h2>${t('sourceTitle')}</h2><p>${t('sourceBody')}</p><p>${t('sourceNote')}</p><div class="info-contact"><p>${t('sourceLinks')}</p><a href="https://wolt.com/ru/kaz/jezqazgan/restaurant/discovery-coffee-jezqazgan" target="_blank" rel="noopener noreferrer">${icon('food')}Wolt · Discovery Coffee</a><a href="https://www.instagram.com/discovery_coffee_zhezkazgan/" target="_blank" rel="noopener noreferrer">${icon('instagram')}Instagram · Discovery Coffee</a><a href="https://2gis.kz/zhezkazgan/firm/70000001106160997" target="_blank" rel="noopener noreferrer">${icon('pin')}2ГИС · Discovery Coffee</a></div>`:`<img class="about-logo" src="assets/logo.webp" alt="Discovery Coffee"><h2>${t('aboutTitle')}</h2><p>${t('aboutBody')}</p><p>${t('aboutSecond')}</p><div class="info-contact"><a href="tel:+77087143179">${icon('phone')}+7 708 714 31 79</a><a href="https://wa.me/77087143179" target="_blank" rel="noopener noreferrer">${icon('whatsapp')}${t('whatsapp')}</a><a href="https://2gis.kz/zhezkazgan/firm/70000001106160997" target="_blank" rel="noopener noreferrer">${icon('pin')}${t('address')}</a><p>${t('hours')}</p></div>`);
  openDialog($('#info-dialog'));
}

document.addEventListener('click',async event=>{
  const button=event.target.closest('button');if(!button)return;
  if(button.dataset.mode){chooseMode(button.dataset.mode);return;}
  if(button.dataset.category){chooseCategory(button.dataset.category);return;}
  if(button.dataset.favorite){toggleFavorite(button.dataset.favorite);return;}
  if(button.dataset.detail){openDetail(button.dataset.detail);return;}
  if(button.dataset.add){if(button.closest('#cart-dialog'))saveStorage('dc-table',$('#table-number')?.value||'');const id=button.dataset.add;isCoffee(byId[id])?openDetail(id):addToCart(id);return;}
  if(button.dataset.variant){detail.note=$('#dish-note').value;detail.id=button.dataset.variant;renderDetail();return;}
  if(button.dataset.detailQty){detail.note=$('#dish-note').value;detail.qty=Math.max(1,Math.min(99,detail.qty+Number(button.dataset.detailQty)));renderDetail();return;}
  if(button.dataset.cartQty){const index=Number(button.dataset.line);cart[index].qty=Math.min(99,cart[index].qty+Number(button.dataset.cartQty));if(cart[index].qty<=0)cart.splice(index,1);saveStorage('dc-table',$('#table-number')?.value||'');persistCart();renderProducts();renderCart();return;}
  if(button.dataset.remove!==undefined){cart.splice(Number(button.dataset.remove),1);saveStorage('dc-table',$('#table-number')?.value||'');persistCart();renderProducts();renderCart();return;}
  switch(button.dataset.action){
    case 'close':button.closest('dialog').close();break;
    case 'about':showInfo('about');break;
    case 'sources':showInfo('sources');break;
    case 'cart':if(data)openCart();break;
    case 'all':allMenu();break;
    case 'coffee':state.mode='drinks';renderModes();chooseCategory(categories.find(c=>c.index===16).id,true);break;
    case 'add-detail':addToCart(detail.id,detail.qty,detail.extras,$('#dish-note').value);$('#product-dialog').close();break;
    case 'receipt':if(cart.length)showReceipt();break;
    case 'copy-receipt':try{await navigator.clipboard.writeText(receiptText());notify(t('copied'));}catch{notify(t('copyFailed'));}break;
    case 'save-receipt':{const blob=new Blob([receiptText()],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Discovery-Coffee-order.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);break;}
    case 'reload':location.reload();break;
  }
});
document.addEventListener('change',event=>{
  if(event.target.dataset.addon){detail.note=$('#dish-note').value;const id=event.target.dataset.addon;detail.extras=event.target.checked?[...detail.extras,id]:detail.extras.filter(e=>e!==id);const scroll=$('.detail-content').scrollTop;renderDetail();$('.detail-content').scrollTop=scroll;}
});
$('#language').addEventListener('change',e=>{lang=e.target.value;saveStorage('dc-language',lang);applyLanguage();});
$('#search').addEventListener('input',e=>{state.query=e.target.value;if(state.query)state.category='all';renderCategories();renderProducts();});
$('#clear-search').addEventListener('click',()=>{state.query='';$('#search').value='';renderProducts();$('#search').focus();});
$('#sort').addEventListener('change',e=>{state.sort=e.target.value;renderProducts();});
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}}));

async function init(){
  hydrateIcons();applyLanguage();
  try{
    const responses=await Promise.all([fetch('menu.json'),fetch('menu-kz.json')]);
    if(!responses[0].ok||!responses[1].ok)throw Error('menu unavailable');
    [data,kz]=await Promise.all(responses.map(r=>r.json()));
    byId=Object.fromEntries(data.items.map(item=>[item.id,item]));
    const orderMap={2:0,16:1,0:2,1:3,3:4,6:5,7:6,8:7,4:8,5:9,14:10,15:11,9:12,10:13,11:14,12:15,13:16};
    categories=data.categories.map((c,index)=>({...c,index,cleanName:titleCase(c.name.replace(/[^\p{L}\p{N}\s-]/gu,'').trim()),order:orderMap[index]??index+20}));
    // Keep food, desserts and drinks in coherent groups within the sidebar.
    categories.forEach(c=>c.order=(isDrink(c)?200:isDessert(c)?100:0)+(c.index===2?-1:c.index));
    favorites=new Set([...favorites].filter(id=>byId[id]));
    const saved=readStorage('dc-cart',[]);
    cart=Array.isArray(saved)?saved.filter(c=>c&&byId[c.id]&&Number.isInteger(c.qty)&&c.qty>0&&c.qty<=99&&Array.isArray(c.extras)&&c.extras.every(id=>byId[id])&&typeof c.note==='string').map(c=>({...c,note:c.note.slice(0,250)})):[];
    const coffee=data.items.find(i=>/Латте.*340/.test(i.name));if(coffee?.local_image)$('#coffee-banner-img').src=coffee.local_image;
    applyLanguage();
  }catch(error){$('#products').innerHTML=`<div class="empty-state"><i>${icon('cup')}</i><h4>${t('loadError')}</h4><button class="button dark" data-action="reload">${t('reload')}</button></div>`;console.error('Menu could not be loaded',error);}
}
init();
