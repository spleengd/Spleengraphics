const $=q=>document.querySelector(q), modal=$('#modal'),form=$('form'),msg=$('#message')
for(let i=0;i<115;i++){
 const dot=document.createElement('i'),s=1+Math.random()*2
 dot.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;width:'+s+'px;height:'+s+'px;opacity:'+Math.random()*.75+';animation-delay:-'+Math.random()*8+'s'
 $('.dust').append(dot)
}
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d&&!d.matches(':hover'))d.close()}
})
function show(mode){
 form.hidden=mode!==0
 $('#send').hidden=mode===0
 $('#recap').hidden=mode!==1
 $('[role=status]').textContent=''
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
document.querySelectorAll('.order').forEach((b,i)=>b.onclick=()=>{if(i)form.plan.selectedIndex=i-1;show(0)})
document.querySelectorAll('.contact').forEach(b=>b.onclick=()=>show(2))
form.onsubmit=e=>{
 e.preventDefault()
 msg.value=['Salut Spleen ! Je voudrais commander une miniature Geometry Dash.', 'Formule : '+form.plan.value,'Niveau : '+form.level.value.trim(),form.titleText.value.trim()&&'Texte : '+form.titleText.value.trim(),form.notes.value.trim()&&'Idées : '+form.notes.value.trim()].filter(Boolean).join('\n')
 show(1)
}
$('#edit').onclick=()=>show(0)
async function copy(nick){
 try{await navigator.clipboard.writeText(nick?'spleengmd':msg.value)
 $('[role=status]').textContent=nick?'Pseudo copié.':'Message copié ! Colle-le dans la conversation Discord.'
 }catch{if(!nick){msg.focus();msg.select()}$('[role=status]').textContent=nick?'Pseudo à copier manuellement : spleengmd':'Copie le texte sélectionné manuellement.'}
}
$('#nick').onclick=()=>copy(true)
$('#copy').onclick=()=>copy(false)
const samples=[...document.querySelectorAll('.sample')]
const filters=[...document.querySelectorAll('.filters button')]
filters.forEach((f,i)=>f.onclick=()=>{
 filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===f)))
 document.querySelectorAll('.set').forEach((group,j)=>group.hidden=i!==0&&i!==j+1)
})
function preview(sample){
 const img=sample.querySelector('img'),plan=Number(sample.dataset.plan)
 const target=$('#viewer img')
 target.src=img.src
 target.alt=img.alt
 $('#viewer b').textContent=img.alt
 $('#choose').textContent='Choisir '+form.plan.options[plan].textContent
 $('#choose').onclick=()=>{
  $('#viewer').close()
  form.plan.selectedIndex=plan
  show(0)
 }
 $('#viewer').showModal()
}
samples.forEach(sample=>sample.onclick=()=>preview(sample))
$('#zoom').onclick=()=>preview(samples.find(s=>s.querySelector('img').src===$('#zoom img').src))
