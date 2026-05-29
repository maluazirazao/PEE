import { useState } from "react"
import { useNavigate } from "react-router"

function Corpo(){
 let navega= useNavigate()

    

    function irPraListaPRojectos(){
        navega("/lista_projectos")
    }

    let [nome_projecto,setNomeProjecto]=useState()
    let [data_inicio, setDataInicio] = useState('');
    let [data_fim, setDataFim] = useState('');
    let [orcamento, setOrcamento] = useState('');
    let [estado, setEstado] = useState('Planeado');

    // Bloco Edifício
    let [nome_edificio, setNomeEdificio] = useState('');
    let [localizacao_edificio, setLocalizacaoEdificio] = useState('');
    let [tipo_edificio, setTipoEdificio] = useState('Administração');
    let [area_edificio, setAreaEdificio] = useState('');
    let [ano_construcao, setAnoConstrucao] = useState('');
    let [consumo_mensal, setConsumoMensal] = useState('');

    // Bloco Medidas de Eficiência
    let [tipo_medida, setTipoMedida] = useState('');
    let [investimento, setInvestimento] = useState('');
    let [poupanca_energia, setPoupancaEnergia] = useState('');
    let [poupanca_financeira, setPoupancaFinanceira] = useState('');

    // Bloco Resultados
    let [consumo_pos, setConsumoPos] = useState('');
    let [reducao_percentual, setReducaoPercentual] = useState('');

    let [roi, setRoi] = useState(0);
    let [payback, setPayback] = useState(0);


    async function salvarProjecto(){

        let api = await fetch("/api/projectos/inserir", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                            nome_projecto,
                            data_inicio,
                            data_fim,
                            orcamento,
                            estado,
                            nome_edificio,
                            localizacao_edificio,
                            tipo_edificio,
                            area_edificio,
                            ano_construcao,
                            consumo_mensal,
                            tipo_medida,
                            investimento,
                            poupanca_energia,
                            poupanca_financeira,
                            consumo_pos,
                            reducao_percentual,
                            roi,
                            payback
                        })
        })
        let sms= await api.json()

        alert(sms.mensagem)

    }

    function calculaRoi(){
         if(poupanca_financeira=="" && investimento==""){
          
                setRoi("")
        }
        if(poupanca_financeira!="" && investimento!=""){
            let roi = ((poupanca_financeira-investimento)/investimento)*100
                setRoi(roi)
        }
      

    }
     function calcularPayback(){
        
           if(poupanca_financeira=="" && investimento==""){
          
                setPayback("")
        }
        if(poupanca_financeira!="" && investimento!=""){
            let payback = investimento/poupanca_financeira
                setPayback(payback)
        }

    }

    function calcularPoupancaFinanceira(){
 //    
         
        if(consumo_mensal=="" && reducao_percentual==""){
              
                setPoupancaFinanceira("")
        }

        if(consumo_mensal!="" && reducao_percentual!=""){
            let pf= (consumo_mensal*reducao_percentual)*12*14.74
             setPoupancaFinanceira(pf)
        }
     
    }

    function calculos(){
        calcularPoupancaFinanceira()
        calculaRoi()
        calcularPayback()
    }

    return(
        <div>
       
                {/* Dados do projecto */}

                <div class="bloco">
                    <section id="projectos">
                        <h2>Projecto</h2>
                        <label for="nome_projecto">Nome do projecto</label>
                        <input type="text" 
                               value={nome_projecto} 
                               onChange={(e)=> setNomeProjecto(e.target.value)}
                               id="nome_projecto"
                               name="nome_projecto"/>

                        <label for="data_inicio">Data de Inicio</label>
                        <input type="date" 
                               id="data_inicio"
                               value={data_inicio} 
                               onChange={(e)=> setDataInicio(e.target.value)}
                               name="data_inicio"/>

                        <label for="data_fim">Data de Fim</label>
                        <input type="date"
                               id="data_fim" 
                               value={data_fim} 
                               onChange={(e)=> setDataFim(e.target.value)}
                               name="data_fim"/>

                        <label for="orçamento">Orçamento</label>
                        <input type="number"
                               id="orcamento"
                               value={orcamento}
                               onChange={(e)=> setOrcamento(e.target.value)}
                               name="orcamento"/>

                        <label for="estado">Estado</label>
                        <select id="estado"
                                value={estado}
                                onChange={(e)=> setEstado(e.target.value)} 
                                name="estado">
                            <option>Planeado</option>
                            <option>Em execução</option>
                            <option>Concluído</option>
                        </select>
                    </section>
                

                
                { /*Medidas de Eficiência*/}
                    <section>
                        <h2>Edifício</h2>
                        <label for="nome_edificio">Nome do Edifício</label>
                        <input type="text" 
                               id="nome_edificio" 
                               value={nome_edificio}
                               onChange={(e)=> setNomeEdificio(e.target.value)}
                               name="nome_edificio"/>

                        <label for="localização_edifício">Localização do Edifíçio</label>
                        <input type="text" id="localizacao_edificio" 
                               value={localizacao_edificio}
                               onChange={(e)=> setLocalizacaoEdificio(e.target.value)}
                               name="localizacao_edificio"/>

                        <label for="tipo_edifício">Tipo de edifício</label>
                        <select id="tipo_edificio" 
                                value={tipo_edificio}
                                onChange={(e)=> setTipoEdificio(e.target.value)}
                                nome="tipo_edificio">
                            <option>Admistração</option>
                            <option>Hospital</option>
                            <option>Escola</option>
                            <option>Outros</option>
                        </select>

                        <label for="area_edificio">Area_Edificio</label>
                        <input type="number" id="area_edificio" 
                               value={area_edificio}
                               onChange={(e)=> setAreaEdificio(e.target.value)}
                               name="area_edificio"/>

                        <label for="ano_construcao">Ano de Construção</label>
                        <input type="number" id="ano_construcao" 
                               value={ano_construcao}
                               onChange={(e)=> setAnoConstrucao(e.target.value)}
                               name="ano_construcao"/>

                        <label for="consumo_mensal">Consumo_Mensal</label>
                        <input type="number" id="consumo_mensal" 
                                value={consumo_mensal}
                                onChange={(e)=>{ 
                                    setConsumoMensal(e.target.value)
                                    calculos()
                                }}
                                name="consumo mensal"/>
                    </section>
                </div>

                {/*Medidas de Eficiência */}

                <div class="bloco">
                    <section>
                        <h2>Medidas de Eficiência Energética</h2>
                            <label for="tipo_medida">Tipo de Medida:</label>
                            <input type="text" 
                                   id="tipo_medida" 
                                   value={tipo_medida}
                                   onChange={(e)=> setTipoMedida(e.target.value)}
                                   name="tipo_medida"/>

                            <label for="custo">Investimento (Kz):</label>
                            <input type="number" 
                                   id="investimento"
                                   value={investimento}
                                   onChange={(e)=> {
                                    setInvestimento(e.target.value)
                                    calculos()
                                    }}
                                   name="custo"/>

                            <label for="poupanca_energia">Poupança Energética (kWh/ano):</label>
                            <input type="number" 
                                   id="poupanca_energia" 
                                   value={poupanca_energia}
                                   onChange={(e)=> setPoupancaEnergia(e.target.value)}
                                   name="poupanca_energia"/>

                            <p >Poupança Financeira (Kz/ano):
                            <span 
                                   id="poupanca_financeira" 
                                   onChange={(e)=> {
                                    setPoupancaFinanceira(e.target.value)
                                    calculos()
                                    }}
                                   name="poupanca_financeira">{poupanca_financeira}</span>
                                 </p>
                    </section>

                    {/*RESULTADOS */}

                    <section>
                        <h2>Resultados Pós-Intervenção</h2>
                        <label for="consumo_pos">Consumo Pós-Intervenção (kWh/mês):</label>
                        <input type="number" 
                               id="consumo_pos" 
                               value={consumo_pos}
                               onChange={(e)=> setConsumoPos(e.target.value)}
                               name="consumo_pos" />

                        <label for="reducao_percentual">Redução Percentual (%):</label>
                        <input type="number" 
                               id="reducao_percentual" 
                               value={reducao_percentual}
                               onChange={(e)=>{ 
                                setReducaoPercentual(e.target.value)
                                calculos()
                                
                               }}
                               name="reducao_percentual"/>

                        <label for="roi">ROI (%):</label>
                        <span id="roi" name="roi">{roi}</span>

                        <label for="payback">Payback (anos):</label>
                        <span id="payback" name="payback"> {payback} </span>
                    </section>
                   
                </div>
                <div id="btnSalvarEVerProjecto">
                    <button id="salvar" onClick={()=>salvarProjecto()}>Salvar Projecto</button>
                    <button onClick={()=>irPraListaPRojectos()}>Projectos</button>
                </div>
                   
                    

        </div>
    )
}

export default Corpo