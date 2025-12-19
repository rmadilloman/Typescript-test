
function calculateAge(birthDateStr: string): number {
  const birthDate = new Date(birthDateStr);

  if (isNaN(birthDate.getTime())) {
    return -1;
  }

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();

  return age;
}
//and so the "tyepscript" thing here is inputting a non string value in any of these errors it out before running the function.
let ageTxt: string = " Is what your age is!"
console.log(calculateAge("1990-05-15") + ageTxt);
console.log(calculateAge("2000-12-18") + ageTxt);
console.log(calculateAge("1998-12-19") + ageTxt);
console.log(calculateAge("2025-12-18") + ageTxt);
console.log(calculateAge("1980-12-20") + ageTxt);
console.log(calculateAge("invalid") + ageTxt); 
//npm start to run