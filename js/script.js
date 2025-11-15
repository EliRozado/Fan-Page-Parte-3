/* Mode Oscuro */
function activarDarkmode(){
    document.body.classList.add('darkmode');
    localStorage.setItem('darkmode','active');
};

function desactivarDarkmode(){
    document.body.classList.remove('darkmode');
    localStorage.setItem('darkmode','inactive');
};


/* Expresiones regulares */
const nombreExp = /[A-Za-zÀ-ÿ\\s]/
const emailExp = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/
const comentarioExp = /[\\s\\w\\W]/

/* Funciones de validación */
function validarVacio(contenido){
    if(contenido === null || contenido == ""){
        return false
    }else{
        return true
    }
};

function validarContenido(e, expresion, contenedor_msg_error, email=false){
    if(validarVacio(e.target.value)){
        contenedor_msg_error.innerText = '';
        
        if(expresion.test(e.target.value)){
            e.target.classList.remove("error");
            contenedor_msg_error.innerText = '';
            return true;
        }else{
            e.target.classList.add("error");
            if(email){
                contenedor_msg_error.innerText = '*Error: Debe seguir el siguiente formato: name@example.com';
            }else{
                contenedor_msg_error.innerText = '*Error: El campo solo debe contener letras';
            }
            return false;
        }
    }else{
        campoVacioEstilo(e.target, contenedor_msg_error)
        return false;
    }     
}

function campoVacioEstilo(elemento, contenedor_msg_error){
    elemento.classList.add("error");
    contenedor_msg_error.innerText = '*Error: El campo no puede estar vacio';
}

let darkmode = localStorage.getItem("darkmode");

document.addEventListener("DOMContentLoaded", function(){
    const botonTema = document.getElementById("tema");

    if(darkmode === "active"){activarDarkmode()};

    botonTema.addEventListener("click", function(){
        darkmode = localStorage.getItem("darkmode");
        darkmode !== "active" ? activarDarkmode() : desactivarDarkmode()
    });

    /* Formulario */

    const nombre = document.querySelector("input[name=fname]");
    const apellido = document.querySelector("input[name=lname]");
    const email = document.querySelector("input[name=email]");
    const comentario = document.querySelector("textarea[name=comment]")
    const formulario = document.getElementById("Formulario");

    const errorNombre = document.getElementById("errorNombre");
    const errorApellido = document.getElementById("errorApellido");
    const errorEmail = document.getElementById("errorEmail");
    const errorComentario = document.getElementById("errorComentario");

    let validacionNombre = false;
    let validacionApellido = false;
    let validacionEmail = false;
    let validacionComentario = false;

    // Blur se dispara cada vez que el mouse sale del campo
    nombre.addEventListener("blur", function(e){
        validacionNombre = validarContenido(e, nombreExp, errorNombre);
    })

    apellido.addEventListener("blur", function(e){
        validacionApellido = validarContenido(e, nombreExp, errorApellido);   
    })

    email.addEventListener("blur", function(e){
        validacionEmail = validarContenido(e, emailExp, errorEmail, true);
    })

    comentario.addEventListener("blur", function(e){
        validacionComentario = validarContenido(e, comentarioExp, errorComentario);
    })

    formulario.addEventListener("submit", function(e){
        e.preventDefault();

        if(validacionApellido && validacionComentario && validacionEmail && validacionNombre){
            alert("Formulado enviado exitosamente!")
        }else{
            if(!validarVacio(nombre.value)){
            campoVacioEstilo(nombre, errorNombre)
            }
            if(!validarVacio(apellido.value)){
                campoVacioEstilo(apellido, errorApellido)
            }
            if(!validarVacio(email.value)){
                campoVacioEstilo(email, errorEmail)
            }
            if(!validarVacio(comentario.value)){
                campoVacioEstilo(comentario, errorComentario)
            }
        }
    })
})