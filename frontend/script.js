fetch("http://localhost:5001/students")
.then(r=>r.json())
.then(data=>{
  table.innerHTML = `
    <tr>
      <th>SRN</th><th>Name</th><th>Dept</th><th>CGPA</th>
    </tr>`;
  data.forEach(s=>{
    table.innerHTML += `
      <tr>
        <td>${s.srn}</td>
        <td>${s.name}</td>
        <td>${s.dept}</td>
        <td>${s.cgpa}</td>
      </tr>`;
  });
});

addForm.addEventListener("submit", e=>{
  e.preventDefault();
  fetch("http://localhost:5001/add-student",{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify({
      srn:srn.value,
      name:name.value,
      dept:dept.value,
      cgpa:cgpa.value
    })
  }).then(()=>location.reload());
});
