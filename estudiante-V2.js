class Estudiante {

#nombre;
#edad;
#nota;


    constructor(nombre, edad, nota) {
        this.setNombre(nombre);
        this.setEdad(edad);
        this.setNota(nota);


}
//cadena vacia que el nombre sea un nombre real conif y typeof
setNombre(nombre){
        if (typeof nombre !== "string") {
            //si no es cadena de texto o si viene vacio entonces tira error
            throw new Error("El nombre no es valido");
        }

        this.#nombre = nombre;

    }
setEdad(edad){

    //clasula que condiciona que sea un numero 
    if ( !number.isInteger(edad)) {
        throw new Error("Formato de la edad no es valido");
        
    }

//validar edad maxima
if (edad < 12) {
    throw new Error("Edad minima no permitida");
    
}

this.#edad = edad;


}

setNota(nota){
    //determina si edad ingresado es numerico y si es un valor valido
if ( !number.isFinite (nota)) {
    throw new Error("dato no valido");
    
}
//validar minimos y maximos
if (nota < 0 || nota > 100) {
    throw new Error("Nota fuera de rango");
    
    }

this.#nota = nota;
}
//getters

getNombre(){
    return this.#nombre
}
getEdad(){
    return this.#edad
}
getNota(){
    return this.#nota
}

}

//manejo de errores 

//establecer la implementacion del manejo de errores

try {
    const estudiante1 = new Estudiante("juanita", "20", 95);
console.log(estudiante1.getNombre());

} catch (error) {
    console.log("Error al crear el objeto", error.message );
    
}

