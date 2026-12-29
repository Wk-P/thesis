const steps = [
  [60, [0,0], [0.9,0.6], 'Both hosts fit. A has the higher score and takes Service 1.'],
  [40, [60,0], [0.4,0.8], 'Both hosts fit again. B wins and takes Service 2.'],
  [30, [60,40], [0.9,0.5], 'A scores higher, but Service 1 blocks it. B takes Service 3.'],
  [20, [60,70], [0.3,0.9], 'B has only 10 units free. A takes Service 4.'],
  [0, [80,70], [], 'All four services fit. Services 1 and 3 run on different hosts.']
]
let step = 0
const el = id => document.getElementById(id)
function show() {
  const [demand, used, scores, reason] = steps[step]
  el('step').textContent = demand ? 'Service ' + (step+1) + ' needs ' + demand + ' units' : 'Placement complete'
  el('hosts').innerHTML = [100,80].map((cap,i)=>{
    const free = cap-used[i]
    const status = !demand ? (i?'Services 2 + 3':'Services 1 + 4') : free<demand?'Capacity mask':step===2&&!i?'Conflict mask':'Eligible'
    return '<div class="'+(status.endsWith('mask')?'blocked':'')+'"><b>Host '+('AB'[i])+' · '+free+' free</b><div class="bar"><i style="width:'+100*used[i]/cap+'%"></i></div>'+used[i]+' / '+cap+' used<br>'+status+(demand?' · Score '+scores[i]:'')+'</div>'
  }).join('')
  el('back').disabled = !step
  el('next').textContent = demand?'Next step →':'Restart'
  el('reason').textContent = reason
}
el('back').onclick = ()=>{step--;show()}
el('next').onclick = ()=>{step=(step+1)%steps.length;show()}
show()
