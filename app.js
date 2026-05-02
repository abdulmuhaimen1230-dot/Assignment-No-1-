// ==========================================
// ALL ASSIGNMENT QUESTIONS (1-10) - FINAL FIXED
// ==========================================

let loginAttempts = 0; 
let currentBalance = 10000;

// --- QUESTION 1: Training Institute ---
function question1() {
    let sub1 = Number(prompt("Subject 1 marks (0-100):"));
    let sub2 = Number(prompt("Subject 2 marks (0-100):"));

    if (isNaN(sub1) || isNaN(sub2) || sub1 < 0 || sub1 > 100 || sub2 < 0 || sub2 > 100) {
        alert("Error: Invalid marks!");
    } else {
        let avg = (sub1 + sub2) / 2;
        if (sub1 < 40 || sub2 < 40) {
            alert("Result: Fail");
        } else {
            if (avg >= 75) alert("Grade: Excellent");
            else if (avg >= 60) alert("Grade: Good");
            else if (avg >= 50) alert("Grade: Pass");
            else alert("Grade: Fail");
        }
        if (sub1 > 85 && sub2 > 85) alert("Outstanding Performance");
    }
}

// --- QUESTION 2: Login System ---
function question2() {
    const correctUser = "admin";
    const correctPass = "12345";
    
    let user = prompt("Enter Username:");

    if (user !== correctUser) {
        alert("Access Denied: Incorrect Username");
        return; 
    }

    let pass = prompt("Enter Password:");

    if (pass === correctPass) {
        if (loginAttempts === 0) {
            alert("Login Successful – Welcome Back");
        } else {
            alert("Login Successful");
        }
        loginAttempts = 0;
    } else {
        loginAttempts++;
        
        if (loginAttempts > 2) {
            alert("Incorrect Password\nToo many attempts");
        } else {
            alert("Incorrect Password");
        }
    }
}

// --- QUESTION 3: Shop Billing ---
function question3() {
    let items = { "laptop": 6000, "mobile": 4500, "watch": 2000 };
    let choice = prompt("Enter product name: Laptop, Mobile, or Watch").toLowerCase();

    if (items[choice]) {
        let price = items[choice];
        if (price > 4000) alert("Premium Product Selected");
        let total = price;
        if (total > 5000) total *= 0.85; 
        else if (total > 3000) total *= 0.90; 
        alert("Final Bill: " + total);
    } else {
        alert("Product not available");
    }
}

// --- QUESTION 4: Working Hours ---
function question4() {
    let hrs = Number(prompt("Enter working hours (0-24):"));
    if (hrs < 0 || hrs > 24 || isNaN(hrs)) {
        alert("Error: Invalid hours");
    } else {
        if (hrs >= 8) alert("Full working day");
        else if (hrs >= 4) alert("Partially present");
        else alert("Absent");
        if (hrs > 10) alert("Overtime Detected");
    }
}

// --- QUESTION 5: Password Checker ---
function question5() {
    let pass = prompt("Enter Password:");
    if (pass.length < 6) {
        alert("Password Strength: Weak Password");
    } else {
        let hasNum = /[0-9]/.test(pass);
        if (hasNum) alert("Password Strength: Strong Password");
        else alert("Password Strength: Medium Password");
    }
    if (pass.includes("123")) alert("Avoid common patterns");
}

// --- QUESTION 6: Bank Deposit ---
function question6() {
    let deposit = Number(prompt("Enter deposit amount:"));
    if (deposit <= 0 || isNaN(deposit)) {
        alert("Error: Invalid amount");
    } else {
        currentBalance += deposit;
        if (deposit > 20000) alert("Large Deposit Detected");
        if (currentBalance > 100000) alert("High Account Balance");
        alert("Updated Balance: " + currentBalance);
    }
}

// --- QUESTION 7: Attendance ---
function question7() {
    let present = Number(prompt("Days present (out of 30):"));
    if (present < 0 || present > 30 || isNaN(present)) {
        alert("Error: Invalid input");
    } else {
        let percentage = (present / 30) * 100;
        if (percentage >= 75) alert("Status: Eligible");
        else if (percentage >= 50) alert("Status: Warning");
        else alert("Status: Not Eligible");
        if (percentage === 100) alert("Perfect Attendance");
    }
}

// --- QUESTION 8: Mobile Shop ---
function question8() {
    let brands = ["Samsung", "iPhone", "Nokia"];
    let prices = [45000, 120000, 15000];
    let userBrand = prompt("Enter Mobile Brand (Samsung/iPhone/Nokia):");
    let index = -1;
    
    // Manual search for brand
    for(let i=0; i<brands.length; i++) {
        if(brands[i].toLowerCase() === userBrand.toLowerCase()) {
            index = i;
            break;
        }
    }

    if (index === -1) {
        alert("Brand not available");
    } else {
        let p = prices[index];
        alert("Price: " + p);
        if (p > 50000) alert("High-End Device");
        else if (p >= 20000) alert("Mid-Range Device");
        else alert("Budget Device");
        if (index === 0) alert("Top Selling Brand");
    }
}

// --- QUESTION 9: Quiz System ---
function question9() {
    let score = 0;
    if (prompt("Q1: 2+2?") === "4") score++;
    if (prompt("Q2: Is JS cool? (yes/no)").toLowerCase() === "yes") score++;
    if (prompt("Q3: Capital of Pakistan?").toLowerCase() === "islamabad") score++;

    if (score === 3) { alert("Excellent Performance\nPerfect Score"); }
    else if (score === 2) alert("Good Job");
    else if (score === 1) alert("Needs Improvement");
    else alert("Try Again");
}

// --- QUESTION 10: Grocery Bill ---
function question10() {
    let p1 = Number(prompt("Item 1 Price:"));
    let p2 = Number(prompt("Item 2 Price:"));
    let p3 = Number(prompt("Item 3 Price:"));

    if (p1 <= 0 || p2 <= 0 || p3 <= 0 || isNaN(p1) || isNaN(p2) || isNaN(p3)) {
        alert("Error: Invalid price");
    } else {
        let total = p1 + p2 + p3;
        if (p1 > 2000 || p2 > 2000 || p3 > 2000) alert("Expensive Item Included");
        if (total > 5000) total *= 0.85; 
        else if (total > 3000) total *= 0.90; 
        alert("Final Bill: " + total);
    }
}