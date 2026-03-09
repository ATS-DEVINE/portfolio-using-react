document.addEventListener("DOMContentLoaded", function () {

    let input = document.getElementById("todoinput");
    let btn = document.getElementById("addBtn");
    let list = document.getElementById("list");

    btn.addEventListener("click", addTask);

    function addTask() {
        let taskdata = input.value.trim();

        if (taskdata === "") {
            alert("Please enter the task before adding");
            return;
        }

        let li = document.createElement("li");
        li.textContent = taskdata + " ";

        let delBtn = document.createElement("button");
        delBtn.textContent = "Delete";

        delBtn.addEventListener("click", function () {
            li.remove();
        });

        li.appendChild(delBtn);
        list.appendChild(li);

        input.value = "";
    }

});
