let idAnswer = prompt("Are you wearing your school ID? (yes/no)").toLowerCase();
if (idAnswer === "yes") {
    document.getElementById("id").innerHTML = "Welcome to the event!";
}

let isStudent = prompt("Are you a student? (yes/no)").toLowerCase();
let isSenior = prompt("Are you a senior citizen? (yes/no)").toLowerCase();
if (isStudent === "yes" || isSenior === "yes") {
    document.getElementById("student/senior").innerHTML = "You get a discounted fare.";
} 
else {
    document.getElementById("student/senior").innerHTML = "You will pay the regular fare.";
}

let score = Number(prompt("Enter your quiz score (0-100):"));
if (score >= 90 && score <= 100) {
    document.getElementById("score").innerHTML = "Excellent";
} else if (score >= 75) {
    document.getElementById("score").innerHTML = "Good job";
} else if (score >= 60) {
    document.getElementById("score").innerHTML = "You passed";
} else {
    document.getElementById("score").innerHTML = "You need to review";
}


let choice = prompt("A, B, or C").toUpperCase();
switch (choice) {
    case "A":
        document.getElementById("choice").innerHTML = "A → 1GB for 1 day";
        break;
    case "B":
        document.getElementById("choice").innerHTML = "B → 5GB for 7 days";
        break;
    case "C":
        document.getElementById("choice").innerHTML = "C → 10GB for 30 days";
        break;
    default:
        document.getElementById("choice").innerHTML = "Invalid choice";
}


    let name = prompt("Enter your full name:");
    name = name.toLowerCase();
    let count = 0;
    for (let i = 0; i < name.length; i++) {
    if (name[i] === "a" || name[i] === "e" || name[i] === "i" || name[i] === "o" || name[i] === "u") {
    count++;
}
}
    document.getElementById("name").textContent = "Your name contains " + count + " vowels.";



    let username = prompt("Enter a username:");
    let hasSpace = false;
    for (let i = 0; i < username.length; i++) {
    if (username[i] === " ") {
    hasSpace = true;
}
}
    let user = "";
    if (username.length < 6) {
    user = "Username must be at least 6 characters.";
}   else if (hasSpace) {
   user = "Username must not contain spaces.";
}   else {
    user = "Valid username.";
}
    document.getElementById("username").textContent = user;


    let correctPassword = "Grade9JS";
    let attempts = 0;
    let message = "";
    while (attempts < 3) {
    let password = prompt("Enter password:");
    if (password === correctPassword) {
    message = "Login successful.";
    break;
}   else {
    attempts++;
    if (attempts === 3) {
    message = "Account locked.";
}   else {
    message = "Incorrect password. Try again.";
}
}
    }
    document.getElementById("pass").textContent = message;
