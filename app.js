const $ = id => document.getElementById(id)
const slots = ['09:00','09:30','10:00','10:30','11:00','11:30']
let visits, next
function reset(){
  visits = new Map([['09:00',{id:1,service:'Library card',state:'Waiting'}],
                    ['10:00',{id:2,service:'Room enquiry',state:'Booked'}]])
  next = 3
  $('service').selectedIndex = 0
  render('Choose a time to start.')
}
function action(row,label,callback){
  const button = document.createElement('button')
  button.textContent = label
  button.onclick = callback
  row.append(button)
}
function render(message){
  $('message').textContent = message
  $('time').replaceChildren()
  $('list').replaceChildren()
  let waiting = 0
  for(const time of slots){
    const visit = visits.get(time)
    if(!visit){
      $('time').add(new Option(time,time))
      continue
    }
    const row = document.createElement('div')
    row.className = 'row'
    const summary = document.createElement('div')
    summary.textContent = time+' · T0'+visit.id+' · '+visit.service+' · '+visit.state
    row.append(summary)
    if(visit.state==='Waiting') waiting++
    if(visit.state!=='Complete'){
      const booked = visit.state==='Booked'
      action(row, booked?'Check in':'Complete',()=>{
        visit.state = booked?'Waiting':'Complete'
        render(time+' · '+visit.state)
      })
      action(row,'Cancel',()=>{
        visits.delete(time)
        render(time+' is available again.')
      })
    }
    $('list').append(row)
  }
  $('count').textContent = waiting+' waiting · '+$('time').length+' slots open'
  $('book').disabled = $('time').disabled = !$('time').length
  if(!$('time').length) $('time').add(new Option('Fully booked',''))
}
$('reset').onclick = reset
document.querySelector('form').onsubmit = event=>{
  event.preventDefault()
  const time = $('time').value
  if(!slots.includes(time)||visits.has(time)) return
  visits.set(time,{id:next,service:$('service').value,state:'Booked'})
  render('T0'+next+++' reserved for '+time+'. Check in at the staff desk.')
}
reset()
