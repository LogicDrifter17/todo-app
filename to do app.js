var add = document.getElementById("add");
var input = document.getElementById("task_entry");
var list_box = document.getElementById("task_list");

var i = 1;
var task = {};

add.addEventListener("click", function () {
  if (input.value.trim() !== "") {
    task["task" + i] = input.value;
    console.log(task);

    var list = document.createElement("li");

    var span = document.createElement("span");
    span.innerText = input.value;
    list.appendChild(span);

    var delete_button = document.createElement("button");
    delete_button.innerText = "delete";
    list.appendChild(delete_button);
    var mark_comp_button = document.createElement("button");
         mark_comp_button.innerText = "✔";
        
         
         list.appendChild(mark_comp_button);
        mark_comp_button.addEventListener("click",function(){
          span.style.textDecoration = "line-through";
              
         })



    delete_button.addEventListener("click", function () {
      this.parentElement.remove(); 
  
       
      
      
    });
    
    list_box.appendChild(list);
    i++;
    input.value = "";
  }
});



