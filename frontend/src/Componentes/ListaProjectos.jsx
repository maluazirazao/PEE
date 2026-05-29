import { useState } from "react";
import Cabecalho from "./Cabecalho"
import { useEffect } from "react";
import { useNavigate } from "react-router";

function ListaProjectos(){

let [projectos,setProjectos]= useState([])

        async function buscarDadosProjectos(){
            let api= await fetch("/api/projectos/buscar_dados")
            let dadosRetornado = await api.json();
                setProjectos(dadosRetornado)
                console.log(projectos)
        }
         let navega = useNavigate()


        useEffect(()=>{
              if(!localStorage.getItem("Logado") && localStorage.getItem("Logado")!="sim"){
                navega("/login")
             return
            }
            buscarDadosProjectos()
            console.log(projectos)
        },[])
    return (
<>
<Cabecalho/>
         <div class="tabela-container">
        <table>
            
            <tr>
                <th className="acaoTB" >Deletar</th>
                <th>ID</th>
                <th>Nome Projeto</th>
                <th>Data Início</th>
                <th>Data Fim</th>
                <th>Orçamento</th>
                <th>Estado</th>
                <th>Nome Edifício</th>
                <th>Localização</th>
                <th>Tipo Edifício</th>
                <th>Área</th>
                <th>Ano Construção</th>
                <th>Consumo Mensal</th>
                <th>Tipo Medida</th>
                <th>Investimento</th>
                <th>Poupança Energia</th>
                <th>Poupança Financeira</th>
                <th>Consumo Pós</th>
                <th>Redução %</th>
                <th>ROI</th>
                <th>Payback</th>
            </tr>

            {
                projectos.map((projectoActual)=>(
                    <tr>
                        <td className="acaoTB">X</td>
                         <td>{projectoActual.id}</td>
                        <td>{projectoActual.nome_projecto}</td>
                        <td>{projectoActual.data_inicio}</td>
                        <td>{projectoActual.data_fim}</td>
                        <td>{projectoActual.orcamento}</td>
                        <td>{projectoActual.estado}</td>
                        <td>{projectoActual.nome_edificio}</td>
                        <td>{projectoActual.localizacao_edificio}</td>
                        <td>{projectoActual.tipo_edificio}</td>
                        <td>{projectoActual.area_edificio}</td>
                        <td>{projectoActual.ano_construcao}</td>
                        <td>{projectoActual.consumo_mensal}</td>
                        <td>{projectoActual.tipo_medida}</td>
                        <td>{projectoActual.investimento}</td>
                        <td>{projectoActual.poupanca_energia}</td>
                        <td>{projectoActual.poupanca_financeira}</td>
                        <td>{projectoActual.consumo_pos}</td>
                        <td>{projectoActual.reducao_percentual}</td>
                        <td>{projectoActual.roi}</td>
                        <td>{projectoActual.payback}</td>
                    </tr>
                        )
           
                )
            }

        </table>
        </div>
</>

    )
}
export default ListaProjectos