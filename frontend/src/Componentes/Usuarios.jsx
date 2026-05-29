import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import Cabecalho from "./Cabecalho";

function Usuarios(){


      let navega = useNavigate()

        useEffect(()=>{
            if(!localStorage.getItem("Logado") && localStorage.getItem("Logado")!="sim"){
            navega("/login")
            }
        },[])

    let [nome,setNome]= useState("")
    let [email,setEmail]= useState("")
    let [password,setPassword]= useState("")

    async function salvarUsuario(){
        try {
            alert(nome+email+password)
         
        let api= await fetch("/api/usuarios/inserir",{
            method:"POST",
            headers:{"Content-Type":"Application/json"},
            body: JSON.stringify({nome,email,password})
        })
        
        let resposta = await api.json();

        if(resposta.smsError){
            alert(resposta.smsError)

        }
        else if(resposta.smsSucesso){
            alert(resposta.smsSucesso)

        }
           
        } catch (error) {
            alert("Erro ao Cadastrar usuário")
            console.log(error)
        }
    }

    return   (
    <div>
       <Cabecalho/>
                {/* Registrar os usuários do sistema */}

                <div className="bloco">
                    <section>
                        <h2>Registrar Usuários</h2>
                        <label for="nome">Nome do Usuários</label>
                        <input type="text" 
                               value={nome} 
                               onChange={(e)=> setNome(e.target.value)}
                               id="nome"
                               name="nome"/>

                        <label for="email">Email</label>
                        <input type="email" 
                               id="email"
                               value={email} 
                               onChange={(e)=> setEmail(e.target.value)}
                               name="email"/>

                        <label for="password">Password</label>
                        <input type="text"
                               id="password" 
                               value={password} 
                               onChange={(e)=> setPassword(e.target.value)}
                               name="password"/>
                    </section>
                
                </div>
                    <button id="salvar" onClick={()=>salvarUsuario()}>Salvar</button>


        </div>
    )
}

export default Usuarios;
