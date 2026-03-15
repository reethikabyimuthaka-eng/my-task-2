function togglePassword(id){

let input=document.getElementById(id)

if(input.type==="password"){
input.type="text"
}else{
input.type="password"
}

}

let registerForm=document.getElementById("registerForm")

if(registerForm){

registerForm.addEventListener("submit",function(e){

e.preventDefault()

let password=document.getElementById("password").value
let confirm=document.getElementById("confirmPassword").value
let message=document.getElementById("message")

if(password!==confirm){

message.innerHTML="Passwords do not match"
message.style.color="red"

}else{

message.innerHTML="Registration Successful"
message.style.color="green"

setTimeout(function(){

window.location.href="login.html"

},2000)

}

})

}