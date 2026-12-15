
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
if(toggle&&nav){toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')})}
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('#reservation-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const name=data.get('name');const date=data.get('date');const time=data.get('time');const guests=data.get('guests');const msg=`Hello The Cat's Whiskers, I'd like to request a reservation.\\nName: ${name}\\nDate: ${date}\\nTime: ${time}\\nGuests: ${guests}\\nPhone: ${data.get('phone')}\\nNotes: ${data.get('notes')||'None'}`;const success=document.querySelector('.success');success.classList.add('show');success.textContent='Your email app will open with your reservation request. Your table is not confirmed until the restaurant replies.';window.location.href='mailto:hello@thecatswhiskerssf.com?subject='+encodeURIComponent('Reservation request')+'&body='+encodeURIComponent(msg);})}
