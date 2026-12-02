const compliments = [
  'Твоя усмішка робить цей світ трішечки світлішим. ♡',
  'Ти — людина, поруч із якою навіть звичайний день стає особливим.',
  'У тобі є щось дуже особливе. І це неможливо підробити.',
  'Ти заслуговуєш на турботу, спокій і мільйон приємних дрібниць.',
  'Навіть коли ти цього не помічаєш, ти робиш чиєсь життя кращим.',
  'Твоя доброта — це маленька суперсила. Не забувай про неї!',
  'Ти не мусиш бути ідеальною, щоб бути неймовірною. Спойлер: ти вже така.',
  'Нехай сьогодні станеться хоча б одна маленька причина усміхнутися.',
  'Якби хороші люди світилися, тобі довелося б носити сонцезахисні окуляри. ☀️',
  'Ти — не «занадто». Ти саме така, якою й маєш бути. ♡'
];
const moodMessages = {
  sunny:'Ооо, сонечко! Нехай цей настрій затримається надовше. Надсилаю тобі +100 до удачі ☀️',
  cloudy:'Тоді сьогодні без поспіху. Чайочок, улюблена музика й трішки турботи про себе — звучить як план. ☁️',
  rainy:'Іноді можна просто сумувати. Не треба себе сварити за це. Ти не сама, і після дощу теж буває веселка. 🌷',
  sleepy:'Офіційний дозвіл нічого не вирішувати сьогодні й піти відпочивати. На добраніч, зірочко. 🌙'
};
let last = -1;
const compliment = document.getElementById('compliment');
function nextCompliment(){let n;do{n=Math.floor(Math.random()*compliments.length)}while(n===last);last=n;compliment.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:350});compliment.textContent=compliments[n];}
document.getElementById('newCompliment').addEventListener('click',nextCompliment);
document.querySelectorAll('.mood-card').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.mood-card').forEach(b=>b.classList.remove('active'));btn.classList.add('active');document.getElementById('moodResponse').textContent=moodMessages[btn.dataset.mood];}));
document.getElementById('openLetter').addEventListener('click',e=>{const letter=document.getElementById('letter');letter.hidden=!letter.hidden;e.currentTarget.innerHTML=letter.hidden?'Відкрити лист <span>↗</span>':'Закрити лист <span>♡</span>';if(!letter.hidden)letter.scrollIntoView({behavior:'smooth',block:'center'});});
document.getElementById('themeToggle').addEventListener('click',()=>{document.body.classList.toggle('night');const night=document.body.classList.contains('night');document.getElementById('themeToggle').innerHTML=night?'☀️ <span>денне світло</span>':'🌙 <span>нічна магія</span>';document.querySelector('meta[name="theme-color"]').content=night?'#211e35':'#fff0f5';});
const photos=['photo_1_2026-12-02_23-20-38.jpg','photo_2_2026-12-02_23-20-38.jpg','photo_3_2026-12-02_23-20-38.jpg','photo_4_2026-12-02_23-20-38.jpg','photo_5_2026-12-02_23-20-38.jpg','photo_6_2026-12-02_23-20-38.jpg','photo_7_2026-12-02_23-20-38.jpg','photo_8_2026-12-02_23-20-38.jpg','photo_9_2026-12-02_23-20-38.jpg','photo_10_2026-12-02_23-20-38.jpg'];
const grid=document.getElementById('photoGrid');photos.forEach((file,i)=>{const img=document.createElement('img');img.src='assets/'+file;img.alt='Кумедне фото '+(i+1);img.loading='lazy';img.addEventListener('click',()=>{img.classList.toggle('zoomed');showToast('Ахах, це фото точно заслуговує на окрему нагороду 😂')});grid.appendChild(img)});
const modal=document.getElementById('photoModal');function openModal(){modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.getElementById('openPhotos').addEventListener('click',openModal);document.getElementById('closePhotos').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target.dataset.close)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
let toastTimer;function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400)}
// Маленька пасхалка: натисни на сердечко в логотипі п'ять разів.
let heartClicks=0;document.querySelector('.brand span').addEventListener('click',e=>{e.preventDefault();heartClicks++;if(heartClicks>=5){heartClicks=0;showToast('Секретне повідомлення: Ніка — топчик. Це офіційно. 🏆');document.body.classList.add('party');for(let i=0;i<18;i++){const s=document.createElement('span');s.textContent=['♡','✦','✨'][i%3];s.style.cssText=`position:fixed;z-index:30;left:${Math.random()*100}vw;top:${Math.random()*100}vh;color:#e98eae;font-size:${16+Math.random()*20}px;pointer-events:none;animation:float 1.8s ease-out forwards`;document.body.appendChild(s);setTimeout(()=>s.remove(),1900)}}});
