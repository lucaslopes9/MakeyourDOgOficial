<template>
  <div id="dog-table-container">

     <Message :msg="msg" v-if="msg" />

    <h2>Gerenciamento de Pedidos</h2>
    
    <div id="dog-table">
      <div id="dog-table-heading">
        <div class="column-id">#</div>
        <div class="column-cliente">Cliente</div>
        <div class="column-pao">Pão</div>
        <div class="column-salsicha">Salsicha</div>
        <div class="column-opcionais">Opcionais</div>
        <div class="column-acoes">Ações</div>
      </div>

      <div id="dog-table-rows">
        <div 
          class="dog-table-row" 
          v-for="pedido in pedidos" 
          :key="pedido.id"
          :class="`status-${pedido.status.replace(/\s/g, '').toLowerCase()}`" 
        >
          
          <div class="column-id order-number">{{ pedido.id }}</div>
          <div class="column-cliente">{{ pedido.nome }}</div> 
          <div class="column-pao">{{ pedido.pao }}</div>
          <div class="column-salsicha">{{ pedido.salsicha }}</div>
          
          <div class="column-opcionais">
            <ul>
              <li v-for="opcional in pedido.opcionais" :key="opcional">
                {{ opcional }}
              </li>
            </ul>
          </div>

          <div class="column-acoes">
            <select 
              name="status" 
              :id="'status-' + pedido.id" 
              v-model="pedido.status"
              @change="updatePedidoStatus($event, pedido.id)"
            >
              <option value="">Selecione</option>
              <option v-for="status in statusOpcoes" :key="status" :value="status">{{ status }}</option>
                    
              <option v-for="s in status" value=""></option>

            </select>
            <button class="delete-btn" @click="cancelarPedido(pedido.id)">
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

//importando o componente de mensagem aqui no dashboardo dos pedidos
import Message from './Message.vue';

export default {
  name: "Dashboard",
  data() {
    return {
      pedidos: null, 
      Dog_id: null,
      status: [],
      msg: null,//preenchodo quando o pedido e relido//
      
      // Opções de status
      statusOpcoes: ['solicitado', 'Em preparo', 'Finalizado', 'Cancelado'] 
    
    };
  },


  components: {
    Message
  },
  methods: {
    // 1. MÉTODO DE BUSCA (GET)
    async getPedidos(){
      const req = await fetch("http://localhost:3000/registeredDog");
      const data = await req.json();

      // Armazena os dados na variável 'pedidos'
      this.pedidos = data; 
      console.log(this.pedidos);
    },

    // 2. MÉTODO PARA ATUALIZAR O STATUS (requisição PATCH)
    async updatePedidoStatus(event, id) {
      const novoStatus = event.target.value;
      const dataJson = JSON.stringify({ status: novoStatus });

      await fetch(`http://localhost:3000/registeredDog/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: dataJson
      });

      this.msg = `Pedido #${id} atualizado para "${novoStatus}" com sucesso!`;

         // Faz a mensagem sumir após 3 segundos
    setTimeout(() => {
  this.msg = null;
 }, 3000);


      // O v-model no template cuida da atualização do estado local.
    },

   

     

    // 3. MÉTODO PARA CANCELAR/DELETAR PEDIDO (requisição DELETE)
    async cancelarPedido(id) {
      if (confirm(`Tem certeza que deseja cancelar o pedido #${id}?`)) {
        
        // 3a. Deleta no backend
        await fetch(`http://localhost:3000/registeredDog/${id}`, {
          method: "DELETE"
        });
        
        // 3b. Atualiza o frontend removendo o item do array 'pedidos'
        this.pedidos = this.pedidos.filter(pedido => pedido.id !== id);


        // 3c. ESTAS DUAS LINHAS FAZEM A MENSAGEM APARECER:
    this.msg = `Pedido #${id} cancelado com sucesso!`;

    // 3d. ESTA LINHA FAZ A MENSAGEM SUMIR APÓS 3 SEGUNDOS:
    setTimeout(() => {
      this.msg = null;
    }, 3000);

        // aula 30- resgatar os status:


        // 3. Exibe a mensagem de sucesso
   


    // 4. Faz a mensagem sumir após 3 segundos
  


      }
    }
  },

  

  mounted() {
    this.getPedidos();
  }
}
</script>


<style>
/* 1. Ajuste do seletor Dog-table para dog-table */
#dog-table {
  max-width: 1200px; /* Aumentei para comportar 6 colunas */
  margin: 0 auto;
}

/* 2. Definindo o Flexbox para as Linhas */
#dog-table-heading,
.dog-table-row {
  display: flex;
  width: 100%;
  border-bottom: 1px solid #ccc;
  padding: 10px 0;
  text-align: center; /* Centraliza o texto nas colunas */
}

#dog-table-heading {
  font-weight: bold;
  background-color: #f0f0f0;
  border-bottom: 3px solid #333;
}

/* 3. Definindo Larguras para as Colunas */
/* Aplica-se a todos os divs filhos diretos das linhas */
#dog-table-heading > div, 
.dog-table-row > div {
    /* Define uma largura base para distribuição */
    flex: 1; 
    padding: 0 5px; /* Adiciona um espaço interno */
    min-width: 100px; /* Garante que não fiquem muito estreitas */
}

/* Ajustes de largura específicos */
.column-id {
    flex: 0 0 5%; /* Largura fixa menor para o ID */
}

.column-acoes {
    flex: 0 0 20%; /* Largura maior para os botões/selects */
}

.dog-table-row ul {
    list-style: none; /* Remove bolinhas dos opcionais */
    padding: 0;
    margin: 0;
}
</style>


