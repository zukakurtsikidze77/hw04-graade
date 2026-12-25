// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91 && score <= 100) {
    grade = "A";
} else if (score >= 81 && score < 91) {
    grade = "B";
} else if (score >= 51 && score <81) {
    grade = "C";
} else if (score >= 30 && score < 51) {
    grade = "D";
} else {
    grade = "F";
};




let message;
switch (grade) {
  case "A":
    message = "ფრიადი";
    break;
  case "B":
    message = "ძალიან კარგი";
    break;
  case "C":
    message = "დამაკმაყოფილებელია.";
    break;
  case "D":
    message = "ჩაიჭერი";
    break;
  default:
    message = "ძალიან ცუდია";
    break;
}
console.log(`passed, score: ${score} ${message}`);
