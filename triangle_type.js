function checkTriangleType(a, b, c) {
  if (a === b && b === c) {
    console.log("Equilateral Triangle");
  }
  else if (a === b | b === c | c === a) {
    console.log("Isosceles Triangle");
  }
  else {
    console.log("Scalene Triangle");
  }
}

checkTriangleType(5, 5, 5); // Equilateral
checkTriangleType(5, 5, 8); // Isosceles (a==b)
checkTriangleType(5, 8, 8); // Isosceles (b==c)
checkTriangleType(5, 8, 5); // Isosceles (c==a) - This was the one failing before!
checkTriangleType(3, 4, 5); // Scalene