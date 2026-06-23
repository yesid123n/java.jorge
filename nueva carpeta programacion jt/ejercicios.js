let numero = prompt("Digite el número de 4 dígitos:");

if (numero.length != 4 || isNaN(numero)) {

    document.write("Número no válido");

} else {

    let d1 = parseInt(numero[0]);
    let d2 = parseInt(numero[1]);
    let d3 = parseInt(numero[2]);
    let d4 = parseInt(numero[3]);

    let estado;
    let tipo;
    let direccion;

    if (d1 % 2 == 0) {
        estado = "Hay una aeronave en el aire";
    } else {
        estado = "No hay aeronave en el aire";
    }

    switch (d2) {
        case 1:
            tipo = "Avión militar";
            break;
        case 2:
            tipo = "Avión civil de carga";
            break;
        case 3:
            tipo = "Avión civil de pasajeros";
            break;
        case 4:
            tipo = "Aeronave sin permiso";
            break;
        case 5:
            tipo = "Aeronave de supertransporte";
            break;
        case 6:
            tipo = "Aeronave enemiga";
            break;
        case 7:
            tipo = "Avión mixto";
            break;
        case 8:
            tipo = "Helicóptero";
            break;
        case 9:
            tipo = "Globo aerostático";
            break;
        case 0:
            tipo = "Dirigible";
            break;
    }

    if (d4 == 0 || d4 == 1) {
        direccion = "Norte";
    } 
    else if (d4 == 2 || d4 == 3) {
        direccion = "Sur";
    } 
    else if (d4 == 4 || d4 == 5) {
        direccion = "Oriente";
    } 
    else if (d4 == 6 || d4 == 7) {
        direccion = "Occidente";
    } 
    else {
        direccion = "Desconocido";
    }

    document.write("Estado: " + estado + "<br>");
    document.write("Tipo: " + tipo + "<br>");
    document.write("Distancia: " + d3 + " km<br>");
    document.write("Dirección: " + direccion);
}