$(document).ready(function(){
 	
		'use strict'
	
	  const passInput = document.getElementById('exampleInputPassword1');
	  const validarContrasena = () => {
	    if (!passInput) return;
	    const val = passInput.value || '';
	    const valida = val.trim().length >= 6 && /[a-zA-Z]/.test(val) && /[0-9]/.test(val);
	    passInput.setCustomValidity(valida ? '' : 'La contraseña debe tener al menos 6 caracteres e incluir letras y números.');
	  };
	  if (passInput) {
	    passInput.addEventListener('input', validarContrasena);
	  }

	  // Fetch all the forms we want to apply custom Bootstrap validation styles to
	  const forms = document.querySelectorAll('.needs-validation')
	
	  // Loop over them and prevent submission
	  Array.from(forms).forEach(form => {
	    form.addEventListener('submit', event => {
	      validarContrasena();
	      if (!form.checkValidity()) {
	        event.preventDefault()
	        event.stopPropagation()
	      }
	
	      form.classList.add('was-validated')
	    }, false)
	  })
});

function getRandomColor(){
	const letras = '0123456789ABCDEF';
	let color = '#';
	for (let i = 0; i < 6; i++){
		color += letras[Math.floor(Math.random() * 16)]
	}
	
	document.getElementById("imagenUsuario").value = color;
	
}