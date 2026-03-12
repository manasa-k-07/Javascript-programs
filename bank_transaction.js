// Program to perform Bank Deposit, Withdraw and Balance Check
console.log("Welcome to Canara bank");
let balance = 0;
let again = true;
while (again) {
  let op = prompt("Select , 1.Deposit , 2.Withdrwn , 3.Balance").toLowerCase();
  if (op === "1" || op === "d" || op === "deposit") {
    let deposit = Number(prompt("Enter deposited amount"));
    if (deposit < 0 || isNaN(deposit)) {
      alert("Amount should be positive");
    } 
    else {
      balance += deposit;
      console.log("Deposited amount is", deposit);
      console.log("Current balance is", balance);
    }
  } 
  else if (op === "2" || op === "w" || op === "withdrawn") {
    withdrawn = Number(prompt("Enter the amonut to withdraw"));
    if (withdrawn > balance) {
      alert("Insufficient balance");
    } 
    else if (withdrawn < 0 || isNaN(withdrawn)) {
      alert("Please provide proper input");
    } 
    else {
      balance -= withdrawn;
      console.log("Withdrawn amount is", withdrawn);
      console.log("Current balance is", balance);
    }
  } 
  else if (op === "3" || op === "b" || op === "balance") {
    console.log("Balance is", balance);
  }
   else {
    alert("Invalid input");
  }
  again = confirm("Do you want to continue");
}
console.log("Thanks for banking");
