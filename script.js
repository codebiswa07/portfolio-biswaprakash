/* cursor */
const cur=document.getElementById('cursor'),ring=document.getElementById('cursor-ring');
let rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';
  setTimeout(()=>{ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px';},60);
});
document.querySelectorAll('a,button,.ftab').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cur.style.width='16px';cur.style.height='16px';ring.style.width='52px';ring.style.height='52px';});
  el.addEventListener('mouseleave',()=>{cur.style.width='10px';cur.style.height='10px';ring.style.width='36px';ring.style.height='36px';});
});

/* scroll */
window.addEventListener('scroll',()=>{
  const s=window.scrollY,h=document.body.scrollHeight-window.innerHeight;
  document.getElementById('progress').style.width=(s/h*100)+'%';
  document.getElementById('navbar').classList.toggle('scrolled',s>30);
});

/* hamburger */
const ham=document.getElementById('ham'),mNav=document.getElementById('mNav');
ham.addEventListener('click',()=>{ham.classList.toggle('open');mNav.classList.toggle('open');});
function closeMNav(){ham.classList.remove('open');mNav.classList.remove('open');}

/* reveal */
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('up');
      e.target.querySelectorAll('.fill').forEach(f=>f.style.width=f.dataset.w+'%');
      io.unobserve(e.target);
    }
  });
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* filter tabs */
document.querySelectorAll('.ftab').forEach(t=>{
  t.addEventListener('click',()=>{document.querySelectorAll('.ftab').forEach(x=>x.classList.remove('active'));t.classList.add('active');});
});

/* form */
async function handleSend() {
  const nameEl = document.getElementById('fn');
  const emailEl = document.getElementById('fe');
  const subjectEl = document.getElementById('fs');
  const messageEl = document.getElementById('fm');
  const hiddenEl = document.getElementById('fb');
  const toast = document.getElementById('toast');

  const n = nameEl.value.trim();
  const e = emailEl.value.trim();
  const s = subjectEl.value.trim();
  const m = messageEl.value.trim();

  if (!n || !e || !m) {
    alert('Please fill in name, email, and message.');
    return;
  }

  try {
    const response = await fetch('ltrbx.contact/fc9e2051-1699-462a-95d9-ae76058bf2d5', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: n,
        email: e,
        subject: s,
        message: m,
        sentAt: new Date().toISOString()
      }),
    });

    if (response.ok) {
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 4000);

      [nameEl, emailEl, subjectEl, messageEl, hiddenEl].forEach(el => {
        if (el) el.value = '';
      });
      
    } else {
      alert('The server is having trouble. Please try again later.');
    }

  } catch (error) {
    console.error('Error sending data:', error);
    alert('Network error. Check your connection.');
  }
}