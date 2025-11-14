// var inputValue = document.getElementById("inputValue");
// var todoList = document.querySelector(".todo-list");

// const addtodoList=(e)=>{
//     e.preventDefault();

// }
// document.querySelector(".btn").addEventListener("click",(e)=>{
//     addtodoList(e);
//     const divElement =  document.createElement("div");
//     divElement.classList.add("main-todo-div");
//     divElement.innerHTML = `<li>${inputValue.value}</li>
//      <button class="delete-btn">Delete</button>
//      <button class="done-btn">Done</button>`;
     
//     todoList.appendChild(divElement);


   

//     inputValue.value ="";



// })

//  todoList.addEventListener("click", function (e) {
//     // DELETE BUTTON
//     if (e.target.classList.contains("delete-btn")) {
//         e.target.parentElement.remove();
//     }

//      if (e.target.classList.contains("done-btn")) {
//         let item = e.target.parentElement.querySelector(".todo-item");
//         item.classList.toggle("completed");   // add or remove class
//     }
// });


var inputValue = document.getElementById("inputValue");
var todoList = document.querySelector(".todo-list");

document.querySelector(".btn").addEventListener("click", (e) => {
    e.preventDefault();

    if (inputValue.value.trim() === "") return;

    const divElement = document.createElement("div");
    divElement.classList.add("main-todo-div");

    divElement.innerHTML = `
    <div class="check-div">
        <input type="checkbox" class="check-btn">
        <li class="todo-item">${inputValue.value}</li> </div>
        <button class="delete-btn">Delete</button>
    `;

    todoList.appendChild(divElement);
    inputValue.value = "";
});

todoList.addEventListener("click", function (e) {

    // DELETE
    if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();
    }

    // CHECK / UNCHECK
    if (e.target.classList.contains("check-btn")) {
        let item = e.target.parentElement.querySelector(".todo-item");
        item.classList.toggle("completed");
    }
});



