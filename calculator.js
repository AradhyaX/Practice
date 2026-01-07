function calculator(a, b, operator) {
  switch (operator) {
    case '+':
      // Sir said you can write console.log(a+b)
      // You have to write it INSIDE the case for each operator
      console.log(a + b);
      break;
    case '-':
      // For minus, you write a different console.log
      console.log(a - b);
      break;
    case '*':
      console.log(a * b);
      break;
    case '/':
      console.log(a / b);
      break;
    default:
      console.log("Invalid operator");
  }
}

// Example usage
console.log("Addition:");
calculator(10, 5, '+');

console.log("Subtraction:");
calculator(10, 5, '-'); 