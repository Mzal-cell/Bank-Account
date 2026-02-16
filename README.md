# 🏦 Bank Account Module

A full-stack marathon project demonstrating **JavaScript Closures** and **Encapsulation**.

## Key Features
- **Private State:** The account balance and history cannot be accessed from the console.
- **Validation:** Prevents overdrafts and negative inputs.
- **Closure-Based:** Uses the scope chain to maintain data persistence.

### Technical Concept
* This project uses a "factory function" that creates a closure over the `balance` variable. 
* This ensures that the only way to modify the money is through the official `deposit` and `withdraw` methods.