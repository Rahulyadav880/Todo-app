let inp = document.querySelector("#task");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
btn.addEventListener("click", () => {
    const checkBox = document.createElement("input");
    checkBox.type="checkbox";
    let task = document.createElement("li"); //humne li create kiya hai, jisme task add ho sake
    task.innerText = inp.value;  //input ki value humne pass kiya hai
    
    let dltBtn = document.createElement("button");
    dltBtn.innerText = "delete";
    dltBtn.classList.add("delete");
    task.appendChild(dltBtn);
    
    task.prepend(checkBox); //added checkbox
    ul.appendChild(task); //last me humne task ko add kiya hai
    inp.value = ""; //ye ek empty string hai jo ki task ko add karne ke baad input ko khali karta hai
    
    
    checkBox.addEventListener("click", () => {
        if(checkBox.checked){
            task.style.textDecoration = "line-through";
            task.style.opacity = "0.5";
            ul.appendChild(task);
        }else{
            task.style.textDecoration = "none";
            task.style.opacity = "1";
            let allTasks = ul.querySelectorAll("li");
            let inserted = false;
            for (let t of allTasks) {
                let cb = t.querySelector("input[type='checkbox']");
                if (!cb.checked) {
                    ul.insertBefore(task, t);
                    inserted = true;
                    break;
                }
            }
            // If no unchecked task found, insert at top
            if (!inserted) {
                ul.insertBefore(task, ul.firstChild);
            }
        }
        }
    );
});


ul.addEventListener("click", (event) => {
if(event.target.nodeName == "BUTTON"){
    let taskList = event.target.parentElement;
    taskList.remove();
}
});


