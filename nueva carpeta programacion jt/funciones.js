let numeros  = [10, 15, 42, 35, 13, 85, 22, 22, 99, 75];
for (let num of numeros) {
     document.write(num);
     document.write('<br>');
}
let i=0;
while(i<numeros.length){
  document.write(numeros[i]);
  document.write('<br>');
  i++;
}
let i=0;
do {
  document.write(numeros[i]);
  document.write('<br>');
  i++;
} while(i<numeros.length)

for (let i = 0; i < numeros.length; i++) {
     suma=suma+numeros[i];
}
document.write(suma)
function resta(num1, num2){

 let resta;

 resta = num1 - num2;

 document.write('la resta es: ' + resta);

}



function mult(num1, num2){

 let result = num1 * num2;
  return result;



}