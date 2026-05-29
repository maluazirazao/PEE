let mysql = require("mysql2")
//Criar conexão co a base de dados:

let db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "sgpee"
})

let express = require("express")

let api = express()

api.use(express.json())


api.listen(3000,()=>{
    console.log("Servidor ouvindo na porta 3000")
})




api.post("/api/projectos/inserir",(req,res)=>{

    let {   nome_projecto,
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
            payback	} = req.body

            try {
                salvarPee(nome_projecto,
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
                            payback	)
                        
                res.json({mensagem:"Projecto salvo com sucesso"})
               

            } catch (error) {

                res.json({mensagem:"Erro ao cadastrar o projecto"})
                console.log("Erro ao cadastrar o projecto "+error)
            }

})


api.post("/api/usuarios/login",(req, res)=>{

    try {
      
    let {email, password} =req.body

    if(email || password){
        db.query("SELECT * FROM usuarios WHERE email=? AND password=?", [email, password], (erro,resultado)=>{

            if(erro){
                 res.json({
                    smsErro:"ERRO AO BUSCAR FAZER LOGIN"
                })
            }
            else{
                if(resultado.length>0){
                    res.json({
                        smsSucesso:"Usuario Encontrado",
                        acessoPermitido:true
                    })
                }
                else{
                     res.json({
                        smsNegado:"Usuario Não Encontrado",
                        acessoPermitido:false
                    
                    })
                   } 
            }
        })

    }
    else{
        res.json({
            smsErro:"EMAIL E PASSWORD OBRIGATORIO"
        })
    }


      
    } catch (error) {
        console.log("Erro: "+error)
    }
}
)


//REGISTRAR USUÁRIOIS:


api.post("/api/usuarios/inserir",(req, res)=>{

    try {
      
    let {nome,email, password} =req.body
console.log(nome+email+password)
    if(nome || email || password){
        db.query("INSERT INTO usuarios(nome,email,password)VALUES(?,?,?) ", [nome,email, password], (erro,resultado)=>{

            if(erro){
                 res.json( {smsErro:"ERRO AO REGISTRAR USUÁRIO"}) 
                console.log("NOME, EMAIL E PASSWORD OBRIGATORIOS")
            }
            else{
            
                res.json({
                    smsSucesso:" REGISTRADO COM SUCESSO",
                })
                console.log( "REGISTRADO COM SUCESSO")
                    
            }
        })

    }
    else{
        res.json({
            smsErro:"NOME, EMAIL E PASSWORD OBRIGATORIOS"
        })
                console.log( "NOME, EMAIL E PASSWORD OBRIGATORIOS")

    }


      
    } catch (error) {
        console.log("Erro: "+error)
    }
}
)



//PEGAR DADOS DE PROJECTOS :
api.get("/api/projectos/buscar_dados", (req, res) => {
  try {
    db.query("SELECT * FROM pee", (erro, resultado) => {
      if (erro) {
        console.log("Erro: " + erro);
        return res.json({ smsErro: "ERRO AO SELECCIONAR PROJECTOS" });
      }

      // resultado é um array de objetos (cada linha da tabela)
      res.json(resultado);

      // Se quiser logar os dados no console:
      console.log("Projectos Encontrados:", resultado);
    });
  } catch (error) {
    console.log("Erro: " + error);
    res.json({ smsErro: "Erro inesperado no servidor" });
  }
});








function salvarPee(nome_projecto,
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
    payback	){

        try{

              db.query(`insert into pee(nome_projecto,data_inicio,data_fim,orcamento,estado,
                                    nome_edificio,localizacao_edificio,tipo_edificio,area_edificio,
                                    ano_construcao,consumo_mensal,tipo_medida,investimento,poupanca_energia,
                                    poupanca_financeira,consumo_pos,reducao_percentual,roi,payback)
                    values (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) `,
                    [nome_projecto,data_inicio,data_fim,orcamento,estado,
                    nome_edificio,localizacao_edificio,tipo_edificio,area_edificio,
                    ano_construcao,consumo_mensal,tipo_medida,investimento,poupanca_energia,
                    poupanca_financeira,consumo_pos,reducao_percentual,roi,payback	],
                    (error, result)=>{
                        
                        if(error){
                            console.log("Erro ao salvar o projecto "+error)
                        }
                        else{
                            console.log("Dados do projecto salvo com sucesso")
                        }
                    }
                )

            }
            catch(erro){
                console.log("Erro:"+erro)
            }

}





