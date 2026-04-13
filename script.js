let student=JSON.parse(localStorage.getItem("student")) || [];
let editIndex=-1;

displayStudents();

function addStudent(){
    let name=document.getElementById("name").value.trim();
    let age=Number(document.getElementById("age").value.trim());
     if(name==="" || age===""){
        alert("All field required");
        return;
     }
     if(isNaN(age)){
        alert("Age must be a number");
        return;
     }
    let newStudent={
        name: name,
        age:age,
        img: editIndex===-1 ? `https://i.pravatar.cc/100?img=${Math.floor(Math.random()*70)}`
        :student[editIndex].img
    };
    if(editIndex===-1){
        student.push(newStudent);
    }
    else{
        student[editIndex]=newStudent;
        editIndex=-1;
    }
      saveToLocalStorage();
      displayStudents();

}

function displayStudents() {
    let container=document.getElementById("cardContainer");


     container.innerHTML="";

     student.forEach((student, index)=>{
        container.innerHTML += `
        <div class="card">
        <img src="${student.img}" class="profile">
            <h3>${student.name}</h3>
            <p>Age:${student.age}</p>
            <button onclick="editStudent(${index})">Edit</button>
            <button onclick="deleteStudent(${index})">Delete</button>
        </div>
        `;
     });
    }

    function editStudent(index){
        let s=student[index];

        document.getElementById("name").value=s.name;
        document.getElementById("age").value=s.age;

        editIndex=index;
    }
     function deleteStudent(index){
            student.splice(index,1);
            saveToLocalStorage();
        displayStudents();
   }
 
    function saveToLocalStorage() {
        localStorage.setItem("student",JSON.stringify(student));
    }

    function clearFields(){
        document.getElementById("name").value="";
        document.getElementById("age").value="";
    }


    function searchStudent(){
        let search=document.getElementById("search").value.toLowerCase();
        let filtered=student.filter(student => student.name.toLowerCase().includes(search));
        displayStudents(filtered);
    }

    if (localStorage.getItem("mode")=="light"){
        document.body.classList.add("light-mode");
    }

    function toggleMode() {
        document.body.classList.toggle("light-mode");

        let btn=document.getElementById("modeBtn");

        if(document.body.classList.contains("light-mode"))  {
            localStorage.setItem("mode", "light");
            modeBtn.innerText="Light Mode";

        } else{
            localStorage.setItem("mode", "dark");
            btn.innerText="Dark mode";
        }
    }