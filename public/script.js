document.addEventListener('DOMContentLoaded',()=>{

    
    const botaoAdicionar = document.getElementById('adicionar-produto'); 
    const listaPedidos      = document.getElementById('lista-pedidos');
    const totalElemento     = document.getElementById('total');
    const botaoSalvar       = document.getElementById('salvar-pedidos');
    const nomeProdutoInput  = document.getElementById('nome-produto');
    const precoProdutoInput = document.getElementById('preco-produto');

    let total = 0;
    let imc = 0;
    let pedidosData = [];

    botaoAdicionar.addEventListener('click', function(){

        const nomeProduto = nomeProdutoInput.value.trim();
        const precoProduto =   parseFloat(precoProdutoInput.value);

        if(nomeProduto && !isNaN(precoProduto) && precoProduto > 0){

            listaPedidos.appendChild(li)

           // total  = total + precoProduto;
            total += precoProduto
            totalElemento.textContent = total.toFixed(2).replace(
                    ',', '.')
            
            // conta
            imc = nomeProduto / (precoProduto * precoProduto).textContent == imc.tofixed(2)
            .replace('.',',');

       




        pedidosData.push({
            peso: nomeProduto,
            altura: precoProduto,
        });

        nomeProdutoInput.value = "";
        precoProdutoInput.value = "";
        

              
        
    };






    // vou usar

    botaoSalvar.addEventListener('click', function(){

        if(pedidosData.length === 0){
            alert('Nenhum produto para salvar');
            return;
        }

        const dadosParaSalvar = {
            pedidos: pedidosData,
            total: total.toFixed(2)
        }

        fetch('http://localhost:3000/salvar',{
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(dadosParaSalvar)

        }).then(response => response.text())
            .then(resposta => {
                alert(resposta)
            })
            .catch(error =>{
                console.error('Erro ao salvar dados:', error)
            })

            document.getElementById('lista-pedidos').innerHTML =""
            document.getElementById('total').innerHTML =""
    })
    
    })
}); // final do procedimento