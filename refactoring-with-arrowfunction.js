// Arrow function with a default parameter
const greet = (name = "Guest") => {
    return `Hello, ${name}!`
}

// Call with a name
console.log(greet("Alice"));

// Call without a name (uses default)
console.log(greet());