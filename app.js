const $=s=>document.querySelector(s),money=n=>n+'руб';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P=[
['mini','Фирменные мини-бургеры',49,'n c','Маленькие по размеру, большие по вкусу! Сочные котлеты, нежная булочка, расплавленный сыр и свежие ингредиенты.'],
['combo','Комбо-бургер с креветками',380,'b c','Сочный говяжий бифштекс, расплавленный сыр чеддер, хрустящие кольца с креветками в панировке, свежий салат, томаты и фирменный соус в румяной булочке с кунжутом.'],
['bacon','Чизбургер с беконом',310,'b','Говяжья котлета, чеддер, хрустящий бекон, салат, томаты и соус.'],
['pizza','Фирменный пицца-бургер',2700,'n c','Большой бургер, нарезанный как пицца, — на всю компанию.'],
['crispy','Двойной с хрустящим луком',420,'b','Две котлеты, сыр, хрустящий лук и фирменный соус.'],
['b1','Классический бургер',220,'b','Котлета, сыр, салат и томаты.'],['b2','Чизбургер',250,'b','Сочная котлета и расплавленный сыр.'],
['b3','Двойной чизбургер',340,'b','Две котлеты и двойной сыр.'],['b4','Чикенбургер',230,'b','Хрустящая курица, салат и соус.'],['b5','Двойной бекон-бургер',390,'b','Две котлеты, бекон и сыр.'],
['s1','Картофель фри',129,'s','Золотистый хрустящий картофель с солью.'],['s2','Картофель по-деревенски',149,'s','Румяные дольки со специями и травами.'],['s3','Наггетсы',159,'s','Куриные наггетсы в хрустящей панировке с кетчупом.'],['s4','Луковые кольца',139,'s','Хрустящие кольца лука в золотой панировке.'],['s5','Сырные палочки',179,'s','Тягучий сыр в хрустящей панировке.'],
['d1','Добрый Cola',99,'d','Газированный напиток «Добрый» со вкусом колы.'],['d2','Добрый Апельсин',99,'d','Газированный напиток «Добрый» со вкусом апельсина.'],['d3','Добрый Лимон-Лайм',99,'d','Газированный напиток «Добрый» со вкусом лимона и лайма.']
].map(([id,name,price,cat,text])=>({id,name,price,cat:cat.split(' '),text}));
const CATS=[['n','Новинки'],['b','Бургеры'],['s','Закуски'],['d','Напитки'],['c','Комбо']];
const item=id=>P.find(p=>p.id===id),pic=id=>`img/${id}.webp`;
let S={cart:{},orders:[],user:{name:'',date:'',mail:'',phone:'',addr:'',news:true,ava:''},out:false};
try{Object.assign(S,JSON.parse(localStorage.smallbig||'{}'))}catch(e){}
const save=()=>{try{localStorage.smallbig=JSON.stringify(S)}catch(e){toast('Браузер не дал сохранить данные')}};
let cat='n',ptab=0,query='',search=false,pay=false,timer;
function toast(t){$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2500)}
const count=()=>Object.values(S.cart).reduce((a,b)=>a+b,0),sum=()=>Object.entries(S.cart).reduce((a,[i,n])=>a+item(i).price*n,0);
const badge=()=>count()?`<b class="n">${count()}</b>`:'';
const qty=(n,act,id='')=>`<div class="qty"><button data-a="${act}" data-v="-1" data-id="${id}" aria-label="Меньше">‹</button><span>${n}</span><button data-a="${act}" data-v="1" data-id="${id}" aria-label="Больше">›</button></div>`;
const searchIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="8"/><path d="m16 16 6 6"/></svg>';
const trash='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 2h6v2h6v3H3V4h6zM5 8h14l-1 14H6zm4 3v8h2v-8zm4 0v8h2v-8z"/></svg>';
function cards(){const q=query.trim().toLowerCase(),l=P.filter(p=>q?p.name.toLowerCase().includes(q):p.cat.includes(cat));
return l.length?`<div class="grid">${l.map(p=>`<button class="card item" data-a="open" data-id="${p.id}"><img src="${pic(p.id)}" alt=""><div><h3>${p.name}</h3><p>от ${money(p.price)}</p></div></button>`).join('')}</div>`:`<p class="empty">${q?'Ничего не нашлось. Попробуйте другое название.':'Этот раздел скоро пополнится.'}</p>`}
const V={
home:()=>HOME+`<section class="dh"><div class="band"></div><p class="intro">Small<b>Big</b> – это не просто бургеры, это<br>целый тренд, который мы задаем.</p><img src="img/hero.webp" alt="Фирменный бургер"><p class="big"><em>Фир</em>менные<br>бург<em>еры</em></p><a class="go" href="#menu">Закажи прямо<br>сейчас</a></section>`,
menu:()=>`<h1>Меню</h1>${search?`<input id="q" placeholder="Найти блюдо" aria-label="Поиск" value="${esc(query)}">`:''}<div class="tabs">${CATS.map(([k,n])=>`<button data-a="cat" data-id="${k}" class="${k===cat?'on':''}">${n}</button>`).join('')}</div><div id="list">${cards()}</div>`,
contacts:()=>`<h1>Контакты</h1><div class="contacts">${[['pin','Адрес места нахождения','<p>123124, Российская Федерация, город Такой-то, место такое-то, д. 6, стр. 1, помещение. 3</p>'],['mailf','Адрес электронной почты','<a href="mailto:info@SmallBigrus.ru">info@SmallBigrus.ru</a>'],['phone','Телефон','<a href="tel:+74955410000">8 495 541 00 00</a>']].map(([i,t,c])=>`<div class="con"><i>${I[i]}</i><h3>${t}</h3>${c}</div>`).join('')}</div>`,
cart:()=>{const u=S.user,r=Object.entries(S.cart);return `<div class="cart"><div class="col"><h1>Корзина</h1>${r.map(([id,n])=>`<div class="card row"><img src="${pic(id)}" alt=""><div><h3>${item(id).name}</h3><h3>${money(item(id).price)}</h3>${qty(n,'qty',id)}</div><button class="trash" data-a="del" data-id="${id}" aria-label="Удалить">${trash}</button></div>`).join('')||'<p class="empty">Корзина пуста. Выберите что-нибудь в меню.</p>'}<div class="total"><span>Итого:</span><span>${money(sum())}</span></div><p class="center">${r.length?'<button class="pill topay" data-a="pay">К оформлению заказа</button> ':''}<a class="pill" href="#menu">Вернуться в меню</a></p></div><div class="pw col ${pay?'open':''}" id="panel"><div class="panel"><button class="x" data-a="unpay" aria-label="Закрыть">‹</button><h2>Оформление заказа</h2><form id="order"><h3>Доставка</h3><label><input type="radio" name="way" value="Самовывоз">Самовывоз</label><label><input type="radio" name="way" value="Доставка курьером" checked>Доставка курьером</label><h3>Оплата</h3><label><input type="radio" name="money" value="Онлайн" checked>Онлайн</label><label><input type="radio" name="money" value="При получении">При получении</label><h3>Данные</h3><input name="addr" placeholder="Адрес" value="${esc(u.addr)}" required><input type="tel" name="phone" placeholder="Номер телефона" pattern="[0-9+() \\-]{6,}" value="${esc(u.phone)}" required><input type="email" name="mail" placeholder="Почта" value="${esc(u.mail)}" required><button class="pill">Оформить заказ</button></form></div></div></div>`},
profile:()=>{const u=S.user;
const body=[`<label class="ava" for="ava" title="Сменить фото">${u.ava?`<img src="${u.ava}" alt="Аватар">`:I.user}</label><input type="file" id="ava" accept="image/*"><label class="hint" for="ava">Сменить фото</label><form id="info"><label class="f">Имя<input name="name" value="${esc(u.name)}"></label><label class="f">Дата<input type="date" name="date" value="${esc(u.date)}"></label><label class="f">Почта<input type="email" name="mail" value="${esc(u.mail)}"></label><hr style="border:2px solid"><h3>Уведомления</h3><label><input type="checkbox" name="news" ${u.news?'checked':''}>Я хочу получать информацию на почту</label><button class="pill">Сохранить</button></form>`,
S.orders.map(o=>`<p><b>${o.date}</b> — ${money(o.sum)}<br>${o.text}<br>${o.way}, ${o.money}<br><button class="pill" data-a="again" data-id="${o.id}">Повторить заказ</button></p><br>`).join('')||'<p>Заказов пока нет. Они появятся здесь после оформления.</p>',
'<h3>Мини-бургеры на компанию</h3><p>Добавьте сразу три фирменных мини-бургера.</p><br><button class="pill" data-a="promo">Добавить в корзину</button>'][ptab];
return `<div class="profile"><h1>Профиль</h1><div class="pgrid"><div class="ptabs">${['Информация','Мои заказы','Личные акции'].map((t,i)=>`<button data-a="ptab" data-id="${i}" class="${i===ptab?'on':''}">${t}</button>`).join('')}</div><div><div class="prof">${body}</div>${ptab?'':'<p class="center"><button class="pill l" data-a="clear">Очистить данные</button></p>'}</div></div></div>`}};
const page=()=>V[location.hash.slice(1)]?location.hash.slice(1):'home';
function chrome(){const p=page(),nav=[['menu','Меню','menu'],['contacts','Контакты','mail'],['cart','Корзина','cart'],['profile','Профиль','user']];
$('header').innerHTML=`<button class="ib back" data-a="back" aria-label="Назад"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 2 7 12l10 10"/></svg></button><a class="logo" href="#home" aria-label="На главную"><img src="img/logo.webp" alt="SmallBig"><img class="mk" src="img/mark.webp" alt=""></a><button class="ib find" data-a="find" aria-label="Поиск">${searchIcon}</button><div class="top">${[nav[0],nav[1],nav[3],nav[2]].map(([k,n])=>`<a href="#${k}" class="${p===k?'on':''} ${k==='cart'?'ct':''}" aria-label="${n}">${k==='cart'?I.cart+badge():n}</a>`).join('')}</div>`;
$('.tabbar').innerHTML=nav.map(([k,n,i])=>`<a href="#${k}" class="${p===k?'on':''}"><i>${I[i]}</i>${n}${k==='cart'?badge():''}</a>`).join('')}
function render(){const p=page();document.body.className='p-'+p+(['contacts','cart'].includes(p)?' nofind':'');chrome();$('main').innerHTML=V[p]()}
let cur,n=1;
function modal(){const p=item(cur);$('#modal').innerHTML=`<div class="box" role="dialog" aria-modal="true" aria-label="${p.name}"><button class="back" data-a="close" aria-label="Закрыть">‹</button><img src="${pic(cur)}" alt=""><h2>${p.name}</h2><p>${p.text}</p><h2>${money(p.price*n)}</h2>${qty(n,'mq')}<button class="pill" data-a="add">Заказать</button></div>`;$('#modal').hidden=false}
const add=(id,k)=>{S.cart[id]=Math.min(99,(S.cart[id]||0)+k);save()};
const A={
open:id=>{cur=id;n=1;modal()},close:()=>$('#modal').hidden=true,mq:(_,v)=>{n=Math.max(1,Math.min(99,n+v));modal()},
add:()=>{add(cur,n);A.close();chrome();toast('Добавлено в корзину')},
cat:id=>{cat=id;query='';render()},ptab:id=>{ptab=+id;render()},
qty:(id,v)=>{S.cart[id]=Math.max(1,Math.min(99,S.cart[id]+v));save();render()},del:id=>{delete S.cart[id];save();render()},
pay:()=>{pay=true;$('#panel').classList.add('open')},unpay:()=>{pay=false;$('#panel')?.classList.remove('open')},
back:()=>history.length>1?history.back():location.hash='home',
find:()=>{search=page()!=='menu'||!search;query='';page()==='menu'?render():location.hash='menu';setTimeout(()=>$('#q')?.focus(),50)},
clear:()=>{Object.assign(S.user,{name:'',date:'',mail:'',phone:'',addr:''});S.orders=[];save();render();toast('Данные и заказы очищены')},
promo:()=>{add('mini',3);chrome();toast('Три мини-бургера в корзине')},
again:id=>{const o=S.orders.find(o=>o.id==id);for(const[i,k]of Object.entries(o.cart))add(i,k);location.hash='cart'}};
document.addEventListener('click',e=>{if(e.target.id==='modal')return A.close();if(e.target.id==='panel')return A.unpay();const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset.id,+b.dataset.v)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){A.close();A.unpay()}if(e.key==='Enter'&&e.target.matches('.hit'))e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))});
document.addEventListener('input',e=>{if(e.target.id==='q'){query=e.target.value;$('#list').innerHTML=cards()}});
document.addEventListener('change',e=>{if(e.target.id!=='ava'||!e.target.files[0])return;const im=new Image(),url=URL.createObjectURL(e.target.files[0]);
im.onload=()=>{const c=document.createElement('canvas'),s=Math.min(im.width,im.height);c.width=c.height=300;c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,300,300);S.user.ava=c.toDataURL('image/jpeg',.85);URL.revokeObjectURL(url);save();const box=$('.ava');if(box)box.innerHTML=`<img src="${S.user.ava}" alt="Аватар">`;toast('Фото обновлено')};
im.onerror=()=>toast('Этот файл не открылся. Выберите JPG или PNG.');im.src=url});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));
if(f.id==='info'){Object.assign(S.user,d,{news:!!d.news});save();return toast('Изменения сохранены')}
if(!count())return toast('Сначала добавьте блюда в корзину');
const{way,money:m,...u}=d;Object.assign(S.user,u);S.orders.unshift({id:Date.now(),date:new Date().toLocaleDateString('ru-RU'),sum:sum(),cart:{...S.cart},text:Object.entries(S.cart).map(([i,k])=>item(i).name+' × '+k).join(', '),way,money:m});
S.cart={};pay=false;save();render();toast('Заказ оформлен! Он в разделе «Мои заказы»')});
addEventListener('hashchange',()=>{if(page()!=='menu'){search=false;query=''}pay=false;A.close();render();scrollTo(0,0)});
render();
