// TAB SWITCH
const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(btn=>{
  btn.onclick = ()=>{
    tabs.forEach(b=>b.classList.remove("active"));
    contents.forEach(c=>c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  };
});

// ADD PROJECT
function addProject(){
  const input = document.getElementById("projectInput");
  if(!input.value.trim()) return;

  const li = document.createElement("li");
  li.textContent = input.value;
  document.getElementById("projectList").appendChild(li);
  input.value="";
}

// THEME TOGGLE
function toggleTheme(){
  document.body.classList.toggle("light");
}