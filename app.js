const side1 = "5"
const side2 = "5"
const side3 = "5"


if (side1===side2 && side2===side3){
    console.log("Equilateral triangle")
} else if (side1===side2 || side2===side3 || side1===side3) { 
    console.log("Isoceles triangle")
} else {
    console.log("Scalene Triangle")
}







