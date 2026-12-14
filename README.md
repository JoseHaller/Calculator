# Calculator
Calculator

A functional, browser-based calculator built with vanilla HTML, CSS, and JavaScript as the final project of The Odin Project Foundations course.

Features

Basic Arithmetic Operations: Supports addition (+), subtraction (-), multiplication (x), and division (÷).

Operation Chaining: Evaluates pairs of numbers sequentially when chaining multiple operators without pressing =.

Decimal Rounding: Automatically rounds long decimal results to prevent display overflow.

Error Handling: Prevents division by zero with a custom error message instead of crashing or returning Infinity.

Display Controls:

AC (All Clear): Resets the display and clears all stored operands and operators.

DEL (Delete): Removes the last entered digit from the current operand.

Smart Reset: Typing a new number immediately after pressing = starts a fresh calculation automatically.

Built With

HTML5: Semantic structure divided into display and keyboard blocks (#numbers, #operators, #specials).

CSS3: Flexbox layout with box-sizing: border-box for aligned keys and responsive sizing.

JavaScript (ES6+): DOM manipulation, event listeners, and state management.

Getting Started

Clone the repository:

git clone https://github.com/JoseHaller/calculator.git

Navigate to the project folder and open index.html in your browser.