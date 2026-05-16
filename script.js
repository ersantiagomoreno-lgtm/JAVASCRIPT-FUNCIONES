const apellido = "benitez";
const nombre = "juan";
let edad = 18
let estudianteActivo = true;


let list = ["rojo","azul", "amarillo"];
let persona =  {
    nombre: "juan",
    edad: 38
};

if (edad >= 28){
    console.log("Es mayor de edad")
}else{
    console.log("es menor de edad")
};

for (let i=1; i<5; i++){
    console.log(i)
}

let contador = 1;

while(contador <=5){
    console.log (contador)
    contador++;
}
function saludar(nombre){
    console.log("hola, mi nobre es "+nombre)
}

const sumar= (a,b)=> {
    return a+b;
}

let multiplicar = (a,b) => a*b;

console.log(multiplicar(5,4));

function cambiarTexto(){
    let titulo = document.getElementById("titulo");
    titulo.innerText = "hola chicos de web";
}

let estudiantes=[];

function agregarEstu(){
    let nombre = document.getElementById("nombre").value;
    let edad = document.getElementById("edad").value;

    let estudiante = {
        nombre: nombre,
        edad : parseInt(edad)

    };
    estudiantes.push(estudiante);
    document.getElementById("nombre").value="";
    document.getElementById("edad").value="";
}

function mostrarEstu(){
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    for (let i = 0; i < estudiantes.length; i++) {
        let item = document.createElement("li");
        item.innerText =  estudiantes[i].nombre+" - "+ estudiantes[i].edad+" años";
        lista.appendChild(item)   
    }
}

function filtrarEstu(){
let lista = document.getElementById("lista")
lista.innerHTML = "";
let mayores = estudiantes.filter(est =>est.edad>=18 ); 

mayores.forEach(est => {
     let item = document.createElement("li");
        item.innerText =  est.nombre+" - "+ est.edad+" años";
        lista.appendChild(item)   
    }
);
}