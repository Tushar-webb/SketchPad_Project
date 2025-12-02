Etch-a-Sketch Grid Project

This is a simple interactive Etch-a-Sketch style grid drawing project built with HTML, CSS, and JavaScript.
You can generate a grid of up to 100 × 100 squares, and draw on it by hovering your mouse over the boxes.

✨ Features

Default 16×16 grid on page load

Custom grid size:
Click “Input number of squares!” and enter a number (1–100) to generate a new grid.

Drawing modes:

Black color mode: Default

Random color mode: Click “Randomize color” to enable rainbow-color drawing

Responsive grid:
Grid always stays within a 600×600 pixel container
Each square automatically resizes based on the selected grid size.

📁 Project Structure
index.html     → Main webpage
style.css      → Styling for layout and grid
script.js      → Logic for grid creation and color effects

🛠️ How It Works
1. Grid Creation

JavaScript creates num * num <div> elements and appends them inside the #secondHolder container.
Each square’s size = 596 / num so everything fits neatly inside a 600px box.

2. Drawing

When you hover over a square:

If Randomize color is ON → it applies a random RGB color

Otherwise → it turns black

3. User Input

Press the input button and enter a value from 1 to 100 to refresh the grid.