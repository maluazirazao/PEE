import { useNavigate } from "react-router"

function Cabecalho(){
 let navega= useNavigate()

    function terminarSessao(){
        localStorage.removeItem("Logado")
        navega("/login")

    }
    function  irPraUsuarios(){
        navega("/usuarios")
    }
    function  irPraRegistraProjectos(){
        navega("/")
    }
  

    return(
        <div>
            <header>

            <h1>Gestão de Projectos de Eficiência Energética</h1>
            <div id="terminar">
                 <button onClick={()=>irPraRegistraProjectos()}>Registrar Projectos</button>
                 <button onClick={()=>irPraUsuarios()}>Registrar Usuários</button>
                 <button onClick={()=>terminarSessao()}>Terminar sessão</button>
            </div>
            </header>

            <div id="capa">

            </div>

        </div>
    )
}

export default Cabecalho