// Contact Form Validation

document.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.getElementById("name").value.trim();

    let email =
    document.getElementById("email").value.trim();

    let message =
    document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){

        alert("⚠ Please fill all fields.");

        return;
    }

    let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        alert("⚠ Please enter a valid email address.");

        return;
    }

    alert("🎉 Form Submitted Successfully!");

    document.getElementById("contactForm").reset();

});


// To-Do List

let totalTasks = 0;
let completedTasks = 0;

function addTask(){

    let input =
    document.getElementById("taskInput");

    let task =
    input.value.trim();

    if(task === ""){

        alert("⚠ Please enter a task.");

        return;
    }

    totalTasks++;

    let taskDiv =
    document.createElement("div");

    taskDiv.className = "todo-item";

    taskDiv.innerHTML = `

        <span>${task}</span>

        <div>

            <button onclick="completeTask(this)">
                ✔
            </button>

            <button onclick="removeTask(this)">
                ❌
            </button>

        </div>

    `;

    document.getElementById("taskContainer")
    .appendChild(taskDiv);

    input.value = "";

    updateProgress();
}


// Complete Task

function completeTask(button){

    let taskBox =
    button.parentElement.parentElement;

    taskBox.style.background = "#d4edda";

    let messages = [

        "🎉 Great Job! Keep Going!",

        "🚀 Awesome Work!",

        "🏆 You're Getting Closer To Success!",

        "⭐ Fantastic Progress!",

        "💪 Keep Up The Momentum!"

    ];

    let randomMessage =

    messages[
        Math.floor(
            Math.random() *
            messages.length
        )
    ];

    alert(randomMessage);

    completedTasks++;

    updateProgress();

    button.disabled = true;
}


// Delete Task

function removeTask(button){

    let taskBox =
    button.parentElement.parentElement;

    taskBox.remove();
}


// Progress Tracker

function updateProgress(){

    if(totalTasks === 0){

        document.getElementById("progress")
        .innerText = "0%";

        return;
    }

    let percent =

    Math.round(

        (completedTasks / totalTasks)

        * 100

    );

    document.getElementById("progress")
    .innerText = percent + "%";
}


// Countdown Timer

const deadline =

new Date("July 31, 2026 23:59:59")
.getTime();

setInterval(function(){

    let now =
    new Date().getTime();

    let distance =
    deadline - now;

    let days =

    Math.floor(

        distance /

        (1000 * 60 * 60 * 24)

    );

    let hours =

    Math.floor(

        (distance %

        (1000 * 60 * 60 * 24))

        /

        (1000 * 60 * 60)

    );

    let minutes =

    Math.floor(

        (distance %

        (1000 * 60 * 60))

        /

        (1000 * 60)

    );

    document.getElementById("countdown")
    .innerHTML =

    "⏳ Deadline: " +

    days + " Days " +

    hours + " Hours " +

    minutes + " Minutes Left";

},1000);