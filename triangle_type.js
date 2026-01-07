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

checkTriangleType(5, 5, 5);
checkTriangleType(5, 5, 8);
checkTriangleType(5, 8, 8);
checkTriangleType(5, 8, 5);
checkTriangleType(3, 4, 5);