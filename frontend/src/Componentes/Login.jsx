import { useState,useEffect } from "react"
import { useNavigate } from "react-router"

function Login(){

    let navega = useNavigate();
    
    let [email, setEmail]= useState("")
    let [password, setPassword]= useState("")

     
    
      useEffect(()=>{
        if(localStorage.getItem("Logado") && localStorage.getItem("Logado")=="sim"){
          navega("/")
        }
      },[])
            
        async function fazerLogin(){

            let verificar= await fetch("/api/usuarios/login",{
                method: "POST",
                headers: {"Content-Type":"application/json"},
                body:JSON.stringify({
                    email,
                    password
                }) 
            })

    let resposta = await verificar.json()

    if(resposta.smsErro){
        alert(resposta.smsErro)
    }
    else if(resposta.smsNegado){
        alert(resposta.smsNegado)
    }
    else if(resposta.smsSucesso && resposta.acessoPermitido){
        localStorage.setItem("Logado","sim")
        navega("/")
    }
}

    return(

         <div id="Login">

            {/* tela para login */}
            <div class="login-container">
             <h2> Faça o seu login </h2>

             <label for="e-mail">Digite o seu e-mail </label>
             <input
             type="text"
             value={email}
             onChange={(e)=>setEmail(e.target.value)}
             id="e-mail"
             name="e-mail"/>

             <label for="password"> password </label>
             <input
            type="text"
            value={password}
             onChange={(e)=>setPassword(e.target.value)}
            id="password"
            name="passsword"/>

            <button onClick={()=>fazerLogin()} id="entrar">Entrar</button>
             </div>
         </div>

    )

}
export default Login 