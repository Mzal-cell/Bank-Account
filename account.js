function createBankAccount(initialBalance = 0) {
    // These variables are "private" due to Lexical Scope.
    // They are only accessible to the functions defined inside this scope.
    let balance = initialBalance;
    let history = [`Initial balance: ${initialBalance}`];

    return {
        deposit: function(amount) {
            if (amount > 0) {
                balance += amount;
                history.push(`Deposited ${amount}`);
                return `Successfully deposited ${amount}.`;
            }
            return "Invalid deposit amount.";
        },

        withdraw: function(amount) {
            if (amount > balance) {
                return "Insufficient funds!";
            } else if (amount > 0) {
                balance -= amount;
                history.push(`Withdrew ${amount}`);
                return `Successfully withdrew ${amount}.`;
            }
            return "Invalid withdrawal amount.";
        },

        getBalance: function() {
            return `Current Balance: ${balance}`;
        },

        transactionHistory: function() {
            // Returning a copy of the array so the original can't be mutated from outside
            return [...history];
        }
    };
}

// --- Usage ---
const myAccount = createBankAccount(100);

console.log(myAccount.deposit(50));      // "Successfully deposited 50."
console.log(myAccount.withdraw(30));     // "Successfully withdrew 30."
console.log(myAccount.getBalance());     // "Current Balance: 120"
console.log(myAccount.transactionHistory()); 
// ["Initial balance: 100", "Deposited 50", "Withdrew 30"]

// Proof of Privacy:
console.log(myAccount.balance);          // undefined (cannot access directly!)