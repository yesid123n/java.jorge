let caso1, caso2, caso3, caso4;
caso1= '13:19:25';
caso2= '13:19:59';
caso3= '13:59:59';
caso4= '23:59:59';

let hora, min, seg;
const frase = caso1;
const tiempo = caso4.split(':');
console.log(tiempo);  
console.log(tiempo[0]);
console.log(tiempo[1]);
console.log(tiempo[2]);

if (hora==22 && min ==59 && seg ==59){
    hora=0; min=0; seg=0;
}else if(min==59 && seg==59){
    hora+1; min=0; seg=0;
}else if(seg==59){
    min++; seg=0;
}else{
    seg+=1;
}
console.log(hora+'+min+':'+seg')
