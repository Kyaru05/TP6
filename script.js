class Tarea {
    constructor(titulo, descripcion) {
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.completada = false;
    } 
    marcarCompleta() {
        this.completada = !this.completada;
    } 
    getNombre() {
        return this.titulo;
    }
    getDescripcion(){
        return this.descripcion;
    }
    getCondicion() {
        return this.completada ? "Completada" : "Pendiente";
    }
}
var lista = []
function leerDatos(){
    var titulo = document.getElementById("titulo").value
    var descripcion = document.getElementById("descripcion").value
    var tarea = new Tarea(titulo, descripcion)
    lista.push(tarea)
    alert("Tarea ingresada: " + tarea.getNombre() + "\nDescripción ingresada: " + tarea.getDescripcion())
    mostrarTareas()
}
function mostrarTareas(){
    document.getElementById("listaTareas").innerHTML = "";
    for(var i = 0; i < lista.length; i++){
        document.getElementById("listaTareas").innerHTML += "Tarea: " + lista[i].getNombre() + 
        "   <button onclick='cambiarCondicion("+i+")'>" + lista[i].getCondicion()+"</button> <br>" ;
    }  
}
function cambiarCondicion(indice){
    lista[indice].marcarCompleta()
    mostrarTareas()
}
  