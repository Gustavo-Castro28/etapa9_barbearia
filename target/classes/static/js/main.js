// Backend-integrated JS (replaces localStorage mocks)
const API = { clientes:'/api/clientes', servicos:'/api/servicos', agenda:'/api/agendamentos', login:'/api/login' };
const byId = (id) => document.getElementById(id);
async function httpGet(u){ const r=await fetch(u); if(!r.ok) throw new Error('GET '+u); return r.json(); }
async function httpPost(u,b){ const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}); if(!r.ok) throw new Error('POST '+u); return r.json(); }
async function httpDelete(u){ await fetch(u,{method:'DELETE'}); }

async function initIndex(){ const [c,s,a]=await Promise.all([httpGet(API.clientes),httpGet(API.servicos),httpGet(API.agenda)]);
  byId('kpi-servicos')&&(byId('kpi-servicos').textContent=s.length);
  byId('kpi-clientes')&&(byId('kpi-clientes').textContent=c.length);
  byId('kpi-agendamentos')&&(byId('kpi-agendamentos').textContent=a.length);
  const hoje=new Date().toISOString().slice(0,10); const th=a.filter(x=>x.data===hoje).length;
  byId('kpi-hoje')&&(byId('kpi-hoje').textContent=th);
}
async function initClientes(){ const tbody=document.querySelector('#tabela-clientes tbody'); if(!tbody) return;
  const filtro=byId('busca-clientes'); const form=byId('formCliente'); let clientes=await httpGet(API.clientes);
  function render(q=''){ const t=q.trim().toLowerCase(); const data=t?clientes.filter(c=>(c.nome+' '+c.email+' '+c.telefone).toLowerCase().includes(t)):clientes;
    tbody.innerHTML=data.map(c=>`<tr><td>${c.id}</td><td>${c.nome}</td><td>${c.telefone}</td><td>${c.email}</td><td class="text-end"><button class="btn btn-sm btn-outline-danger" data-id="${c.id}">Excluir</button></td></tr>`).join(''); }
  filtro&&filtro.addEventListener('input',e=>render(e.target.value));
  tbody.addEventListener('click',async e=>{ if(e.target.matches('button[data-id]')){{ await httpDelete(API.clientes+'/'+e.target.getAttribute('data-id')); clientes=await httpGet(API.clientes); render(filtro?.value||''); }} });
  form&&form.addEventListener('submit',async e=>{{ e.preventDefault(); e.stopPropagation(); if(!form.checkValidity()) return;
    await httpPost(API.clientes,{{ nome:byId('cliente-nome').value.trim(), telefone:byId('cliente-telefone').value.trim(), email:byId('cliente-email').value.trim() }});
    clientes=await httpGet(API.clientes); form.reset(); form.classList.remove('was-validated'); render(filtro?.value||''); document.querySelector('#modalCliente .btn-close')?.click(); }});
  render();
}
async function initServicos(){ const tbody=document.querySelector('#tabela-servicos tbody'); if(!tbody) return;
  const filtro=byId('busca-servicos'); const form=byId('formServico'); let servicos=await httpGet(API.servicos);
  function render(q=''){ const t=q.trim().toLowerCase(); const data=t?servicos.filter(s=>(s.nome+' '+s.preco+' '+s.duracao).toLowerCase().includes(t)):servicos;
    tbody.innerHTML=data.map(s=>`<tr><td>${s.id}</td><td>${s.nome}</td><td>R$ ${Number(s.preco).toFixed(2)}</td><td>${s.duracao} min</td><td class="text-end"><button class="btn btn-sm btn-outline-danger" data-id="${s.id}">Excluir</button></td></tr>`).join(''); }
  filtro&&filtro.addEventListener('input',e=>render(e.target.value));
  tbody.addEventListener('click',async e=>{ if(e.target.matches('button[data-id]')){{ await httpDelete(API.servicos+'/'+e.target.getAttribute('data-id')); servicos=await httpGet(API.servicos); render(filtro?.value||''); }} });
  form&&form.addEventListener('submit',async e=>{{ e.preventDefault(); e.stopPropagation(); if(!form.checkValidity()) return;
    await httpPost(API.servicos,{{ nome:byId('servico-nome').value.trim(), preco:Number(byId('servico-preco').value), duracao:Number(byId('servico-duracao').value) }});
    servicos=await httpGet(API.servicos); form.reset(); form.classList.remove('was-validated'); render(filtro?.value||''); document.querySelector('#modalServico .btn-close')?.click(); }});
  render();
}
async function initAgendamentos(){ const tbody=document.querySelector('#tabela-agendamentos tbody'); if(!tbody) return;
  const filtro=byId('busca-agenda'); const form=byId('formAgendamento'); const cont=byId('cont-observacao'); const servSel=byId('ag-servico'); const obs=byId('ag-obs');
  let [agenda, servicos]=await Promise.all([httpGet(API.agenda), httpGet(API.servicos)]); servSel&&(servSel.innerHTML=servicos.map(s=>`<option value="${s.id}">${s.nome}</option>`).join(''));
  function render(q=''){ const t=q.trim().toLowerCase(); const data=t?agenda.filter(a=>(a.cliente+' '+a.servico).toLowerCase().includes(t)):agenda;
    tbody.innerHTML=data.map(a=>`<tr><td>${a.id}</td><td>${a.cliente}</td><td>${a.servico}</td><td>R$ ${Number(a.preco).toFixed(2)}</td><td>${a.data}</td><td>${a.hora}</td><td>${a.obs||''}</td><td class="text-end"><button class="btn btn-sm btn-outline-danger" data-id="${a.id}">Excluir</button></td></tr>`).join(''); }
  filtro&&filtro.addEventListener('input',e=>render(e.target.value));
  tbody.addEventListener('click',async e=>{{ if(e.target.matches('button[data-id]')){{ await httpDelete(API.agenda+'/'+e.target.getAttribute('data-id')); agenda=await httpGet(API.agenda); render(filtro?.value||''); initIndex(); }} }});
  form&&form.addEventListener('submit',async e=>{{ e.preventDefault(); e.stopPropagation(); if(!form.checkValidity()) return;
    const serv = servicos.find(s=> String(s.id)===servSel.value); await httpPost(API.agenda,{{ cliente:byId('ag-cliente').value.trim(), servico: serv?.nome||'', preco:Number(serv?.preco||0), data:byId('ag-data').value, hora:byId('ag-hora').value, obs:obs.value.trim() }});
    agenda=await httpGet(API.agenda); form.reset(); form.classList.remove('was-validated'); cont&&(cont.textContent='0'); render(filtro?.value||''); document.querySelector('#modalAgendamento .btn-close')?.click(); initIndex(); }});
  obs&&obs.addEventListener('input', e=>{{ cont&&(cont.textContent=String(e.target.value.length)); }});
  render();
}
function initLogin(){ const form=document.getElementById('formLogin'); if(!form) return;
  form.addEventListener('submit', async e=>{{ e.preventDefault(); e.stopPropagation();
    const res=await httpPost(API.login, {{ email:byId('login-email').value.trim(), senha:byId('login-senha').value }});
    const alert=byId('login-alert');
    if(res.ok){{ alert.classList.remove('d-none','alert-danger'); alert.classList.add('alert-success'); alert.textContent='Login realizado com sucesso!'; setTimeout(()=> (window.location.href='index.html'), 600); }}
    else {{ alert.classList.remove('d-none','alert-success'); alert.classList.add('alert-danger'); alert.textContent='Credenciais inválidas.'; setTimeout(()=> alert.classList.add('d-none'), 3000); }}
  }});
}
document.addEventListener('DOMContentLoaded', ()=>{{ initIndex(); initClientes(); initServicos(); initAgendamentos(); initLogin(); }});
