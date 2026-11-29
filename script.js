function loadTodos() {
   // This function will load the todos from the browser
   const todos = JSON.parse(localStorage.getItem("todos")) || { "todoList": [] };  // short circuiting
   console.log(todos);
   return todos;
}

function addTodoLocalStorage(todoText) {
   const todos = loadTodos();
   todos.todoList.push(todoText);
   localStorage.setItem("todos", JSON.stringify(todos));
    
}



function  appendTodoinHtml(todoText){
   const todoList = document.getElementById("todoList");
  const todo =document.createElement("li");
  todo.textContent=todoText;
   todoList.appendChild(todo)
}
document.addEventListener("DOMContentLoaded", () => {

   const todoInput = document.getElementById("todoInput");


   const submitButton = document.getElementById("addTodo");
      const todoList = document.getElementById("todoList");

   submitButton.addEventListener("click", (event) => {
      const todoText = todoInput.value;
      if (todoText == '') {
         alert("please write something for the todo");
      }
      else {
         addTodoLocalStorage(todoText);
         appendTodoinHtml(todoText);
            todoInput.value ='';

      }
   
});
todoInput.addEventListener("change", (event) => {


   const todoText = event.target.value;
   event.target.value = todoText.trim();
   console.log(event.target.value)
});
loadTodos();
const todos =loadTodos();
todos.todoList.forEach(todo =>{
   const newTodoItem = document.createElement("li");
   newTodoItem.textContent=todo;
   todoList.appendChild(newTodoItem);
 })

});
