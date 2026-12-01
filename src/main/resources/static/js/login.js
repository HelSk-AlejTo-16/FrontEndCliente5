function validarLogin(){
	
	/*alert($("#email").val());
	alert($("#password").val());*/
	var email = document.getElementById("exampleInputEmail1");
	if($("#exampleInputEmail1").val() == "" && $("#exampleInputPassword1").val() == ""){
		var myToast = document.querySelector('#alerta1');
		var toast = new bootstrap.Toast(myToast);
		toast.show();
	}
	else if($("#exampleInputEmail1").val() == ""){
		document.getElementById("exampleInputEmail1").focus();
		var myToast = document.querySelector('#alerta2');
		var toast = new bootstrap.Toast(myToast);
		toast.show();
	}
	else if(email.checkValidity() == false){
		document.getElementById("exampleInputEmail1").focus();
		var myToast = document.querySelector('#alerta3');
		var toast = new bootstrap.Toast(myToast);
		toast.show();
	}
	else if($("#exampleInputPassword1").val() == ""){
		document.getElementById("exampleInputEmail1").focus();
		var myToast = document.querySelector('#alerta4');
		var toast = new bootstrap.Toast(myToast);
		toast.show();
	}
	else{

		$.ajax({
			url : "/verificarLogin",
			contentType:"application/json",
			data : JSON.stringify({correo_electronico: $("#exampleInputEmail1").val(), contrasena:$("#exampleInputPassword1").val()}),
			type : "POST",
			success: function(data){
				console.log(data);
				if(data.nombre == '000'){
					mostrarToastLogin(data.mensaje || "El usuario o contraseña no existen");
				}else{
					localStorage.setItem("usuario", JSON.stringify(data));
					window.location.href = '/inicio';
				}
			},
			error: function(xhr){
				console.log("Error de inicio de sesión", xhr);
				var mensaje = "El usuario o contraseña no existen";
				if(xhr && xhr.status === 429){
					mensaje = "Demasiados intentos de inicio de sesión. Espera un minuto.";
				}else if(xhr && xhr.status >= 500){
					mensaje = "Error temporal del servidor al iniciar sesión. Intenta nuevamente.";
				}else if(xhr && xhr.responseJSON && xhr.responseJSON.mensaje){
					mensaje = xhr.responseJSON.mensaje;
				}
				mostrarToastLogin(mensaje);
			}
		});
	}

}

function mostrarToastLogin(mensaje){
	document.getElementById("exampleInputEmail1").focus();
	var toastBody = document.querySelector('#alerta5 .toast-body');
	if(toastBody){
		toastBody.textContent = mensaje;
	}
	var myToast = document.querySelector('#alerta5');
	var toast = new bootstrap.Toast(myToast);
	toast.show();
}