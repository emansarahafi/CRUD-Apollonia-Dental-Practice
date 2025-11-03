const API = (path) => `http://localhost:4000/api/${path}`;

async function fetchJSON(url, opts) {
  const res = await fetch(url, opts);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

function showMessage(msg, type = 'success'){
  const el = document.getElementById('message');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('success','error');
  if (type === 'error') el.classList.add('error');
  else el.classList.add('success');
  // clear after a bit
  clearTimeout(showMessage._t);
  showMessage._t = setTimeout(()=>{ el.textContent = ''; el.classList.remove('success','error'); }, 3500);
}

async function loadDepartments(){
  const depts = await fetchJSON(API('departments'));
  const list = document.getElementById('deptList');
  const sel = document.getElementById('empDept');
  list.innerHTML = '';
  sel.innerHTML = '';
  depts.forEach(d=>{
    const li = document.createElement('li');
    const left = document.createElement('div'); left.textContent = d.name;
    const right = document.createElement('div');
    const edit = document.createElement('button'); edit.className='secondary'; edit.textContent = 'Edit';
    edit.addEventListener('click', ()=> startDeptEdit(d));
    const del = document.createElement('button'); del.textContent = 'Delete';
    del.addEventListener('click', async ()=>{ if(confirm('Delete department?')){ await fetchJSON(API(`departments/${d._id}`), { method:'DELETE' }); await refresh(); }});
    right.appendChild(edit); right.appendChild(del);
    li.appendChild(left); li.appendChild(right);
    list.appendChild(li);

    const opt = document.createElement('option');
    opt.value = d._id; opt.textContent = d.name; sel.appendChild(opt);
  })
  if (!depts.length) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'No departments yet';
    list.appendChild(li);
  }
}

async function loadEmployees(){
  const emps = await fetchJSON(API('employees'));
  const tbody = document.querySelector('#empTable tbody');
  tbody.innerHTML = '';
  emps.forEach(e=>{
    const tr = document.createElement('tr');
    const name = document.createElement('td'); name.textContent = `${e.firstName} ${e.lastName}`;
    const dept = document.createElement('td');
    if (e.departments && e.departments.length) {
      e.departments.forEach(d=>{
        const b = document.createElement('span'); b.className='dept-badge'; b.textContent = d.name; dept.appendChild(b);
      })
    } else {
      dept.textContent = '(none)';
    }
    const actions = document.createElement('td'); actions.className='actions';
    const edit = document.createElement('button'); edit.className='secondary'; edit.textContent = 'Edit';
    edit.addEventListener('click', ()=> startEmpEdit(e));
    const del = document.createElement('button'); del.textContent = 'Delete';
    del.addEventListener('click', async ()=>{ if(confirm('Delete employee?')){ await fetchJSON(API(`employees/${e._id}`), { method:'DELETE' }); await refresh(); }});
    actions.appendChild(edit); actions.appendChild(del);
    tr.appendChild(name); tr.appendChild(dept); tr.appendChild(actions);
    tbody.appendChild(tr);
  })
  if (!emps.length) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 3;
    td.className = 'empty';
    td.textContent = 'No employees yet';
    tr.appendChild(td);
    tbody.appendChild(tr);
  }
}

async function refresh(){
  await loadDepartments();
  await loadEmployees();
}

// Department editing
let editingDept = null;
function startDeptEdit(d){
  editingDept = d;
  document.getElementById('deptName').value = d.name;
  document.getElementById('deptSubmit').textContent = 'Save';
  document.getElementById('deptCancel').style.display = 'inline-block';
}

document.getElementById('deptCancel').addEventListener('click', ()=>{
  editingDept = null;
  document.getElementById('deptName').value='';
  document.getElementById('deptSubmit').textContent='Add';
  document.getElementById('deptCancel').style.display='none';
});

document.getElementById('deptForm').addEventListener('submit', async (ev)=>{
  ev.preventDefault();
  const name = document.getElementById('deptName').value.trim();
  if (!name) return;
  if (editingDept) {
    await fetchJSON(API(`departments/${editingDept._id}`), { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ name }) });
    showMessage('Department updated');
  } else {
    await fetchJSON(API('departments'), { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ name }) });
    showMessage('Department added');
  }
  editingDept = null;
  document.getElementById('deptName').value='';
  document.getElementById('deptSubmit').textContent='Add';
  document.getElementById('deptCancel').style.display='none';
  await refresh();
});

// Employee editing
let editingEmp = null;
function startEmpEdit(e){
  editingEmp = e;
  document.getElementById('firstName').value = e.firstName;
  document.getElementById('lastName').value = e.lastName;
  document.getElementById('empId').value = e._id;
  const sel = document.getElementById('empDept');
  Array.from(sel.options).forEach(o=> o.selected = false);
  if (e.departments && e.departments.length){
    e.departments.forEach(d=>{ const opt = sel.querySelector(`option[value='${d._id}']`); if (opt) opt.selected = true; });
  }
  document.getElementById('empSubmit').textContent = 'Save';
  document.getElementById('empCancel').style.display = 'inline-block';
}

document.getElementById('empCancel').addEventListener('click', ()=>{
  editingEmp = null;
  document.getElementById('firstName').value='';
  document.getElementById('lastName').value='';
  document.getElementById('empId').value='';
  Array.from(document.getElementById('empDept').options).forEach(o=>o.selected=false);
  document.getElementById('empSubmit').textContent='Add Employee';
  document.getElementById('empCancel').style.display='none';
});

document.getElementById('empForm').addEventListener('submit', async (ev)=>{
  ev.preventDefault();
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const sel = document.getElementById('empDept');
  const department = Array.from(sel.selectedOptions).map(o=>o.value);
  if (!firstName || !lastName) return;
  if (editingEmp && document.getElementById('empId').value) {
    const id = document.getElementById('empId').value;
    await fetchJSON(API(`employees/${id}`), { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ firstName, lastName, department }) });
    showMessage('Employee updated');
  } else {
    await fetchJSON(API('employees'), { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ firstName, lastName, department }) });
    showMessage('Employee added');
  }
  // reset form
  editingEmp = null;
  document.getElementById('firstName').value='';
  document.getElementById('lastName').value='';
  document.getElementById('empId').value='';
  Array.from(sel.options).forEach(o=>o.selected=false);
  document.getElementById('empSubmit').textContent='Add Employee';
  document.getElementById('empCancel').style.display='none';
  await refresh();
});

refresh().catch(err=>{ console.error(err); showMessage(`Error: ${err.message}`, 'error'); } );
