function crearTiendas(contenedorId, min, cantidadTiendas) {
    //encontrar contenedor por su ID
    let elementoContenedor = document.getElementById(contenedorId);

    //loop para crear tantas tiendas como se pidan
    for (let conteoTiendas = 1; conteoTiendas <= cantidadTiendas; conteoTiendas++) {

        //crear el texto del label para poder llamar a la funcion
        let textoEtiqueta = `Tienda: ${conteoTiendas}`;

        //crear tiendas con crearParrafoTienda 
        let parrafoTienda = crearParrafoTienda(textoEtiqueta, min);

        //agregar el parrafo al contenedor
        elementoContenedor.appendChild(parrafoTienda);
    }
}

function crearParrafoTienda(textoLabel, valorMin) {
    //crear las etiquetas <p>
    let elementoParrafo = document.createElement('p');

    //crear la etiqueta <label>
    let elementoEtiqueta = document.createElement('label');
    elementoEtiqueta.innerText = `${textoLabel}: `;

    //conectar con input
    elementoEtiqueta.setAttribute('for', textoLabel);

    //crear input
    let elementoInput = document.createElement('input');

    //establecer atributos de input
    elementoInput.setAttribute('type', 'number');
    elementoInput.setAttribute('id', textoLabel);
    elementoInput.setAttribute('min', valorMin);
    elementoInput.setAttribute('value', 0);

    //agregar label e input al parrafo
    elementoParrafo.appendChild(elementoEtiqueta);
    elementoParrafo.appendChild(elementoInput);

    //devolver parrafo completo
    return elementoParrafo;
}

function extraerNumeroDesdeElemento(elemento) {
    let miTexto = elemento.value;
    let miNumero = Number(miTexto);

    return miNumero;
}

function calcular() {
    let ventas = [];
    let posicionVentas = 0;
    let elementoVentas = document.getElementById('itemsTiendas');

    for (let item of elementoVentas.children) {
        let valorVenta = extraerNumeroDesdeElemento(item.children[1]);
        ventas[posicionVentas] = valorVenta;
        posicionVentas = posicionVentas + 1;
    }

    let totalVentas = sumarTotal(ventas);
    let ventaMayor = calcularMayor(ventas);
    let ventaMenor = calcularMenor(ventas);

    for (let item of elementoVentas.children) {
        // 1. Guardamos el input en una variable para que el código sea más legible
        let input = item.children[1];
        let valorVenta = extraerNumeroDesdeElemento(input);

        // 2. LIMPIEZA (RESET): 
        // En lugar de poner 'menuNeutro', simplemente quitamos las clases de color.
        // Al hacer esto, el input vuelve automáticamente a su diseño original (neutro).
        input.classList.remove('menuInputMayor', 'menuInputMenor');

        // 3. APLICACIÓN:
        // Agregamos la clase específica según el caso.
        if (valorVenta === ventaMayor) {
            input.classList.add('menuInputMayor');
        }
        // Usamos 'else if' para evitar conflictos si ambos valores fueran iguales
        else if (valorVenta === ventaMenor) {
            input.classList.add('menuInputMenor');
        }
    }

    let mensajeSalida = `Total ventas: ${totalVentas}`;
    let elementoSalida = document.getElementById('parrafoSalida');

    elementoSalida.textContent = mensajeSalida;
}

function sumarTotal(array) {
    let total = 0;

    for (let venta of array) {
        total = total + venta;
    }

    return total;
}

function calcularMayor(array) {
    let maximo = array[0];

    for (let venta of array) {
        if (venta > maximo) {
            maximo = venta;
        }
    }

    return maximo;
}

function calcularMenor(array) {
    let minimo = array[0];

    for (let venta of array) {
        if (venta < minimo) {
            minimo = venta;
        }
    }

    return minimo;
}