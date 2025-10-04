let password=document.querySelector(".password");
let eyeicon=document.querySelector(".eyeicon")
console.log(eyeicon)
eyeicon.addEventListener("click",()=>{
   if(!password.value) return
    if(password.type=="password"){
        password.type="text"
        eyeicon.src="images/eye-open.png"
        console.log("this is waleed")
    }else{
        password.type="password"
        eyeicon.src="images/eye-close.png"
    }
})

password.addEventListener("keydown",(e)=>{
    if(e.key==" "){
        e.preventDefault()
    }
})