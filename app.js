// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


//Declarar variables
let arrayAmigos = [];

//Función para el botón de Añadir
function agregarAmigo() {

    let nombreAmigo = document.getElementById('amigo').value;
    
    //Vaciar caja
    document.getElementById('amigo').value = '';

    //Si se intenta agregar a la lista sin colocar un nombre
    if (nombreAmigo === '') {
        alert('Por favor, ingrese un nombre');
    } else {
        arrayAmigos.push(nombreAmigo);
        console.log(arrayAmigos);

        //Mostrar lista de amigos en pantalla
        document.getElementById('listaAmigos').style.display = '';

        let listaAmigos = document.getElementById('listaAmigos');
        let nuevoAmigo = document.createElement('li');
        nuevoAmigo.textContent = nombreAmigo;
        listaAmigos.appendChild(nuevoAmigo);

        // Habilita el botón de sortear si hay 3 o más amigos
        if (arrayAmigos.length >= 3) {
            document.querySelector('.button-draw').disabled = false;
    
        }
    }
}

//Función para el botón de Sortear
function sortearAmigo() {

    if(arrayAmigos.length == 0){
        alert('La lista de amigos esta vacia o ya se sortearon todos los amigos');
        // Ocultar amigo secreto
        document.getElementById('resultado').style.display = 'none';
        // Deshabilitar el botón de sortear
        document.querySelector('.button-draw').disabled = true;
        // Deshabilitar el botón de añadir
        document.querySelector('.button-add').disabled = false;
        
        // Limpiar lista de Amigos en pantalla
        let listaAmigos = document.getElementById('listaAmigos');
        listaAmigos.innerHTML = '';
        listaAmigos.style.display = ''; // Mostrar la lista de nuevo

    } else{
        //Generar un número de manera random que sera usado como indice para extraer uno de los amigos de arrayAmigos
        let indiceRandom = Math.floor(Math.random() * arrayAmigos.length);
        console.log(indiceRandom);
        let amigoRandom = arrayAmigos[indiceRandom];

        //Asegurar que no se repitan los amigos cuando se sortea al eliminar la persona seleccionada del array
        arrayAmigos.splice(indiceRandom, 1);
        console.log(arrayAmigos);

        //Mostrar nombre del amigo sorteado en pantalla
        document.getElementById('resultado').style.display = '';

        let listaSorteada = document.getElementById('resultado');
        listaSorteada.innerHTML = ''; // Limpia el contenido anterior de la lista de resultados
        let amigoSorteado = document.createElement('li');
        amigoSorteado.textContent = `El amigo secreto es: ${amigoRandom}`;
        listaSorteada.appendChild(amigoSorteado);
        
        // Ocultar la lista de amigos
        document.getElementById('listaAmigos').style.display = 'none';

        // Deshabilitar el botón de añadir
        document.querySelector('.button-add').disabled = true;

    }
    
}