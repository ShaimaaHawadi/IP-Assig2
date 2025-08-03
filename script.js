const rectangle = document.getElementById("rectangle");
const button = document.getElementById("moveBtn");

let index = 0;

// Corner definitions
const corners = [
  { top: "", bottom: "20px", left: "20px", right: "", color: "red" },     // Bottom-left
  { top: "20px", bottom: "", left: "20px", right: "", color: "blue" },    // Top-left
  { top: "20px", bottom: "", left: "", right: "20px", color: "green" },   // Top-right
  { top: "", bottom: "20px", left: "", right: "20px", color: "orange" }   // Bottom-right
];

button.addEventListener("click", () => {
  const pos = corners[index];

  // Clear all previous positions
  rectangle.style.top = "auto";
  rectangle.style.bottom = "auto";
  rectangle.style.left = "auto";
  rectangle.style.right = "auto";

  // Apply the new position
  if (pos.top !== "") rectangle.style.top = pos.top;
  if (pos.bottom !== "") rectangle.style.bottom = pos.bottom;
  if (pos.left !== "") rectangle.style.left = pos.left;
  if (pos.right !== "") rectangle.style.right = pos.right;

  // Apply new color
  rectangle.style.backgroundColor = pos.color;

  // Go to next corner
  index = (index + 1) % corners.length;
});
