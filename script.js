const btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
});
document.getElementById('yr').textContent = new Date().getFullYear();

const form = document.getElementById('est-form'), msg = form.querySelector('.form-msg');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (!d.name.trim() || !d.phone.trim()) {
    msg.textContent = 'Please add your name and phone number.';
    msg.classList.add('err');
    return;
  }
  msg.classList.remove('err');
  const body = `Name: ${d.name}\nPhone: ${d.phone}\nTown: ${d.town}\nService: ${d.service}\n\n${d.details}`;
  const via = e.submitter && e.submitter.dataset.via;
  location.href = via === 'sms'
    ? `sms:+12198107081?&body=${encodeURIComponent('Estimate request\n' + body)}`
    : `mailto:Customcutspainting@hotmail.com?subject=${encodeURIComponent('Estimate request: ' + d.service)}&body=${encodeURIComponent(body)}`;
  msg.textContent = 'Your app should open with the message ready to send. If not, call (219) 810-7081.';
});

const io = new IntersectionObserver(es => es.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
}), { threshold: .12 });
document.querySelectorAll('.card,.steps li,.quotes figure,.gallery figure,.projects article').forEach(el => { el.classList.add('rv'); io.observe(el); });
