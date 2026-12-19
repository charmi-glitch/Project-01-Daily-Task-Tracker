
function addTask() {

    // Get the task entered by the user
    let input = document.getElementById("taskInput");

    // Get the task list
    let taskList = document.getElementById("taskList");

    // Create a new list item
    let li = document.createElement("li");

    // Add the entered text to the list
    li.textContent = input.value;

    // Add the task to the webpage
    taskList.appendChild(li);

    // Clear the input box
    input.value = "";
}
