const menu=document.querySelector('#menu')
menu.onclick=()=>menu.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))
let timer
document.querySelectorAll('[data-copy]').forEach(button=>button.onclick=async()=>{
 const value=button.dataset.copy
 try{
  await navigator.clipboard.writeText(value)
  const toast=document.querySelector('output')
  toast.textContent='Copied to clipboard'
  clearTimeout(timer)
  timer=setTimeout(()=>toast.textContent='',2000)
 }catch{window.prompt('Select and copy this text',value)}
})
const nav=document.querySelector('nav')
function closeMenu(){
 nav.classList.remove('open')
 menu.setAttribute('aria-expanded','false')
}
nav.addEventListener('click',closeMenu)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && nav.classList.contains('open')){closeMenu();menu.focus()}
})
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenu()})
// Set ENDPOINT to the URL that receives form submissions (e.g. a Formspree/Web3Forms/FormSubmit address).
const ENDPOINT=''
document.querySelector('#contact')?.addEventListener('submit',async e=>{
 e.preventDefault()
 const form=e.currentTarget,status=form.querySelector('[role=status]'),btn=form.querySelector('button')
 btn.disabled=true
 status.textContent='Sending…'
 try{
  if(!ENDPOINT)throw 0
  const r=await fetch(ENDPOINT,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)})
  if(!r.ok)throw 0
  form.reset()
  status.textContent='Thank you. Your message has been sent.'
 }catch{status.textContent='Sorry, your message could not be sent. Please try again later or write to us by post.'}
 btn.disabled=false
})
