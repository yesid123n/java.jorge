


// EJERCICIO 1


/*
let unidad, cantidad, mi, km, mt

unidad = parseInt(prompt("digite 1 para millas - 2 para kilometros - 3 para metros"))
cantidad = parseFloat(prompt("Digite el valor a convertir: "))

switch(unidad){
    case 1:
        km = cantidad * 1.6093
        mt = cantidad * 1609.34
        document.write(cantidad + " millas, equivalen a " + km + " kilometros; " + mt + " metros")
        break

    case 2:
        mi = cantidad * 0.621371
        mt = cantidad * 1000
        document.write(cantidad + " kilometros, equivalen a " + mi + " millas; " + mt + " metros")
        break

    case 3:
        mi = cantidad * 0.000621371
        km = cantidad / 1000
        document.write(cantidad + " metros, equivalen a " + mi + " millas; " + km + " kilometros")
        break

    default:
        document.write("valores INCORRECTOS.")
}
*/



// EJERCICIO 2


/*
let d1, d2, d3, d4, d5, d6, num, coc

num = parseInt(prompt("ingrese un numero de 6 cifras: "))

d6 = num % 10
coc = Math.trunc(num / 10)

d5 = coc % 10
coc = Math.trunc(coc / 10)

d4 = coc % 10
coc = Math.trunc(coc / 10)

d3 = coc % 10
coc = Math.trunc(coc / 10)

d2 = coc % 10
coc = Math.trunc(coc / 10)

d1 = coc % 10

document.write("la suma es: " + (d4 + d3) + "<br>")
document.write("la multiplicacion es: " + (d1 * d6) + "<br>")
document.write("la resta es: " + (d2 - d5) + "<br>")
*/


// =========================
// EJERCICIO 3
// =========================

/*
let hora = parseInt(prompt("ingrese una hora (0/23):"))
let minutos = parseInt(prompt("ingrese un minuto (0/59):"))
let segundos = parseInt(prompt("ingrese un segundo (0/59):"))

segundos++

if(segundos === 60) {
    segundos = 0
    minutos++
}

if(minutos === 60) {
    minutos = 0
    hora++
}

if(hora === 24) {
    hora = 0
}

hora = String(hora).padStart(2, "0")
minutos = String(minutos).padStart(2, "0")
segundos = String(segundos).padStart(2, "0")

document.write(hora + ":" + minutos + ":" + segundos)
*/



// EJERCICIO 4


// INGRESAR VALORES
let a = parseInt(prompt("ingrese un numero + o - : "))
let b = parseInt(prompt("ingrese un numero + o - : "))
let c = parseInt(prompt("ingrese un numero + o - : "))

// FORMULA DEL DISCRIMINANTE
let discriminante = (b ** 2 - (4 * a * c))

console.log(discriminante)

// SI EL DISCRIMINANTE ES 0
if (discriminante === 0) {

    let cero = (-b) / (2 * a)
    document.write("solo existe una solucion real, que es " + cero)

// SI EL DISCRIMINANTE ES MAYOR A 0
} else if(discriminante > 0) {

    let solucion_1 = (-b + Math.sqrt(discriminante)) / (2 * a)
    let solucion_2 = (-b - Math.sqrt(discriminante)) / (2 * a)

    document.write("hay dos soluciones reales: la solucion 1 es " + solucion_1 + " y la solucion 2 es " + solucion_2)

// SI EL DISCRIMINANTE ES MENOR A 0
} else {

    let real = (-b / (2 * a))
    let imaginaria = (Math.sqrt(-discriminante) / (2 * a))

    document.write("existen dos soluciones imaginarias.<br>")
    document.write("solucion 1: " + real + "+" + imaginaria + "i y la solucion 2: " + real + "-" + imaginaria + "i")
}


