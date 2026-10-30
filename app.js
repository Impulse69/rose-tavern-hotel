'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const today = new Date();
const localDate = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
$$('input[type="date"]').forEach(input => { input.min = localDate; input.value = localDate; });
const menuToggle = $('.menu-toggle');
const mobileMenu = $('#mobile-menu');
function closeMenu() { mobileMenu.hidden = true; menuToggle.setAttribute('aria-expanded','false'); menuToggle.setAttribute('aria-label','Open navigation'); document.body.classList.remove('modal-open'); }
menuToggle.addEventListener('click', () => { const open = menuToggle.getAttribute('aria-expanded') !== 'true'; mobileMenu.hidden = !open; menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.setAttribute('aria-label',open ? 'Close navigation' : 'Open navigation'); document.body.classList.toggle('modal-open',open); });
$$('a',mobileMenu).forEach(link => link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event => { if (event.key === 'Escape' && !mobileMenu.hidden) { closeMenu(); menuToggle.focus(); } if(event.key === 'Tab' && !mobileMenu.hidden){ const links=[menuToggle,...$$('a,button',mobileMenu)];if(event.shiftKey&&document.activeElement===links[0]){event.preventDefault();links.at(-1).focus();}else if(!event.shiftKey&&document.activeElement===links.at(-1)){event.preventDefault();links[0].focus();}} });
window.matchMedia('(min-width: 801px)').addEventListener('change', event => { if(event.matches) closeMenu(); });
const enquiry = $('#enquiry-dialog');
const enquiryForm = $('#enquiry-form');
function showDialog(dialog) { dialog.showModal(); document.body.classList.add('modal-open'); }
$$('dialog').forEach(dialog => { $('.dialog-close',dialog).addEventListener('click',() => dialog.close()); dialog.addEventListener('close',() => document.body.classList.remove('modal-open')); dialog.addEventListener('click',event => { if(event.target === dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();} }); });
function openEnquiry(occasion='A restful stay', date=localDate, guests='2') { closeMenu(); enquiryForm.reset(); enquiryForm.hidden=false; $('#enquiry-result').hidden=true; enquiryForm.elements.occasion.value=occasion; enquiryForm.elements.date.value=date; enquiryForm.elements.guests.value=guests; if(occasion === 'Meet & Greet') enquiryForm.elements.date.value='2026-10-31'; showDialog(enquiry); }
$$('[data-enquire]').forEach(button => button.addEventListener('click',() => openEnquiry(button.dataset.occasion)));
$('#quick-enquiry').addEventListener('submit',event => {event.preventDefault();const data=new FormData(event.currentTarget);openEnquiry(data.get('occasion'),data.get('date'),data.get('guests'));});
$$('[data-room]').forEach(button => button.addEventListener('click',() => {openEnquiry();enquiryForm.elements.message.value=`I’m interested in a room at Rose Tavern. Please share your available room types and rates.`;}));
enquiryForm.addEventListener('submit',event => {
  event.preventDefault();const data=new FormData(enquiryForm);const date=new Date(`${data.get('date')}T12:00:00`).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const body=`Hello Rose Tavern,\n\nI’d like to enquire about ${data.get('occasion').toLowerCase()}.\n\nName: ${data.get('name').trim()}\nEmail: ${data.get('email').trim()}\nPreferred date: ${date}\nGuests: ${data.get('guests')}\n\n${data.get('message').trim()}\n\nPlease confirm availability, prices and any arrangements I should know about.\n\nThank you!`;
  $('#enquiry-text').value=body;$('#send-email').href=`mailto:contact@rosetaverngh.com?subject=${encodeURIComponent(`Rose Tavern enquiry — ${data.get('occasion')}`)}&body=${encodeURIComponent(body)}`;
  enquiryForm.hidden=true;$('#enquiry-result').hidden=false;$('#copy-enquiry').textContent='Copy enquiry';$('#send-email').focus();
});
$('#copy-enquiry').addEventListener('click',async event => {try{await navigator.clipboard.writeText($('#enquiry-text').value);event.currentTarget.textContent='Enquiry copied ';}catch{$('#enquiry-text').focus();$('#enquiry-text').select();event.currentTarget.textContent='Select the text above to copy';}});
$$('[data-gallery]').forEach(button => button.addEventListener('click',() => {const dialog=$('#gallery-dialog');$('img',dialog).src=button.dataset.gallery;$('img',dialog).alt=button.dataset.caption;$('p',dialog).textContent=button.dataset.caption;showDialog(dialog);}));
$('#concept-info').addEventListener('click',()=>showDialog($('#info-dialog')));
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-motion');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});$$('.reveal').forEach(element=>observer.observe(element));}
