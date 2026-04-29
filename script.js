// Array to store goals
let goals = [];

function addGoal() {
    let goalText = document.getElementById("goalInput").value;

    // Condition (validation)
    if (goalText === "") {
        alert("Please enter a goal.");
        return;
    }

    // Add to array
    goals.push(goalText);

    // Clear input
    document.getElementById("goalInput").value = "";

    // Update display
    displayGoals();
}

function displayGoals() {
    let list = "";

    // Loop through goals
    for (let i = 0; i < goals.length; i++) {
        list += `<li>${goals[i]} 
        <button onclick="removeGoal(${i})">Remove</button></li>`;
    }

    document.getElementById("goalList").innerHTML = list;
}

function removeGoal(index) {
    // Remove goal from array
    goals.splice(index, 1);

    // Update display
    displayGoals();
}