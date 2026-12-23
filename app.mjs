import {check} from './skills/maestro-ad-library/scripts/check.mjs'
const el = selector => document.querySelector(selector)
const src = el('#src'), refs = el('#refs'), out = el('output')
function report() {
  out.className = 'review'
  try {
    const result = check(JSON.parse(src.value),refs.value)
    if (result.valid) out.className = ''
    out.textContent = 'Distinct ads matched: '+result.distinct+'\n'+result.rows.map(r=>'Line '+r.line+' — '+r.status).join('\n')
  } catch (e) {
    out.textContent = e instanceof SyntaxError ? 'Check the JSON in the first box.' : e.message
  }
}
function demo() {
  const sample = [{id:'1173696633',source_url:'https://www.linkedin.com/ad-library/detail/1173696633'},
    {id:'meta-1747947405706920',source_url:'https://www.facebook.com/ads/library/?id=1747947405706920'}]
  src.value = JSON.stringify(sample,null,2)
  refs.value = sample.map(a=>a.id+' '+sample[0].source_url).join('\n')
  report()
}
el('form').onsubmit = e=>{e.preventDefault();report()}
el('form').oninput = ()=>{out.textContent='Check citations to refresh the results.';out.className=''}
el('#clear').onclick = ()=>{src.value = refs.value = '';out.textContent = 'Paste your results and citations.';out.className='';src.focus()}
el('#demo').onclick = demo
const fix = el('#fix')
function updateSampleButton() {
  fix.disabled = src.value !== original[0] || refs.value !== original[1]
}
fix.onclick = () => {
  updateSampleButton()
  if (fix.disabled) return
  refs.value = JSON.parse(src.value).map(row => row.id+' '+row.source_url).join('\n')
  report()
  updateSampleButton()
}

demo()
const original = [src.value,refs.value]
el('form').addEventListener('input',updateSampleButton)
for (const button of [el('#clear'),el('#demo')]) button.addEventListener('click',updateSampleButton)
