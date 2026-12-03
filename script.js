function loadTodos() {
   // This function will load the todos from the browser
   const todos = JSON.parse(localStorage.getItem("todos")) || { "todoList": [] };  // short circuiting
   console.log(todos);
   return todos;
}

function addTodoLocalStorage(todo) {
   const todos = loadTodos();
   todos.todoList.push(todo);
   localStorage.setItem("todos", JSON.stringify(todos));

}

function executeFilterAction(event) {
   const todoList = document.getElementById("todoList");
   const element = event.target;
   const value = element.getAttribute("data-filter");
   todoList.innerHTML = '';  // Clear the todo list
   const todos = loadTodos();
   if (value == "all") {
      console.log(todoList);
      todos.todoList.forEach(todo =>{
         appendTodoinHtml(todo);
      })
   }
   else if (value == "pending") {
      todos.todoList.forEach(todo => {
         if (todo.isCompleted != true) {
            appendTodoinHtml(todo);
         }
      })
   }
   else {
      todos.todoList.forEach(todo => {
         if (todo.isCompleted === true) {
            appendTodoinHtml(todo);
         }

   })

      }
   }


function appendTodoinHtml(todo) {
   const todoList = document.getElementById("todoList");
   const todoItem = document.createElement("li");
   const textDiv = document.createElement("div");
   textDiv.textContent = todo.text;
   todoItem.classList.add("todoItem");


   const wrapper = document.createElement("div");
   wrapper.classList.add("todoButtons");





   const editBtn = document.createElement("button");
   editBtn.textContent = "Edit";
   editBtn.classList.add("editBtn");

   const deleteBtn = document.createElement("button");
   deleteBtn.textContent = "Delete";
   deleteBtn.classList.add("deleteBtn");
   const completeBtn = document.createElement("button");
   completeBtn.textContent = "Complete";
   completeBtn.classList.add("completeBtn");

   wrapper.appendChild(editBtn);
   wrapper.appendChild(deleteBtn);
   wrapper.appendChild(completeBtn);
   todoItem.appendChild(textDiv);
   todoItem.appendChild(wrapper);
   todoList.appendChild(todoItem)
}
document.addEventListener("DOMContentLoaded", () => {

   const todoInput = document.getElementById("todoInput");


   const submitButton = document.getElementById("addTodo");
   const todoList = document.getElementById("todoList");

   const filterBtns = document.getElementsByClassName("filterBtn");
   console.log(filterBtns);
   for(const btn of filterBtns){
      console.log(btn)
      btn.addEventListener("click", executeFilterAction)
   }
   submitButton.addEventListener("click", (event) => {
      const todoText = todoInput.value;
      if (todoText == '') {
         alert("please write something for the todo");
      }
      else {
         addTodoLocalStorage({ text: todoText, isCompleted: false });
         appendTodoinHtml({ text: todoText, isCompleted: false });
         todoInput.value = '';

      }

   });
   todoInput.addEventListener("change", (event) => {


      const todoText = event.target.value;
      event.target.value = todoText.trim();
      console.log(event.target.value)
   });
   loadTodos();
   const todos = loadTodos();
   todos.todoList.forEach(todo => {
      appendTodoinHtml(todo);
   })

});
