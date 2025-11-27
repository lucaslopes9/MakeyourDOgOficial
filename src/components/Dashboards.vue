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
          v-if="pedidos && pedidos.length > 0"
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
              <option value="" disabled>Selecione</option>
              <option v-for="status in statusOpcoes" :key="status" :value="status">{{ status }}</option>
            </select>
            <button class="delete-btn" @click="cancelarPedido(pedido.id)">
              Cancelar
            </button>
          </div>
        </div>
        <div v-else>
            <p>Nenhum pedido encontrado. Verifique o arquivo hotdogs.json.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Message from './Message.vue';

export default {
  name: "Dashboard",
  data() {
    return {
      pedidos: null, 
      Dog_id: null,
      msg: null,
      // Opções de status
      statusOpcoes: ['solicitado', 'Em preparo', 'Finalizado', 'Cancelado'] 
    };
  },
  components: {
    Message
  },
  methods: {
    // 1. MÉTODO DE BUSCA CORRIGIDO: Busca do JSON estático
    async getPedidos(){
      try {
        // 💡 CORREÇÃO: Busca o JSON na raiz do projeto (pasta public/)
        const req = await fetch("/hotdogs.json");
        
        if (!req.ok) {
            throw new Error('Erro ao carregar hotdogs.json');
        }

        const data = await req.json();

        // 💡 CORREÇÃO: Armazena o array de pedidos (assuming it's named 'registeredDog')
        this.pedidos = data.registeredDog || []; 
      } catch (error) {
        console.error("Erro ao carregar pedidos:", error);
        this.msg = "Não foi possível carregar os pedidos. Verifique o hotdogs.json.";
        setTimeout(() => this.msg = null, 5000);
      }
    },

    // 2. MÉTODO PARA ATUALIZAR O STATUS (SIMULAÇÃO)
    updatePedidoStatus(event, id) {
      const novoStatus = event.target.value;
      
      // 🛑 REQUISIÇÃO PATCH DESATIVADA
      // Simulação: o v-model já atualizou o estado local do pedido.

      this.msg = `[SIMULADO] Pedido #${id} atualizado para "${novoStatus}" com sucesso! (PATCH desativado)`;
      
      setTimeout(() => {
        this.msg = null;
      }, 3000);
    },

    // 3. MÉTODO PARA CANCELAR/DELETAR PEDIDO (SIMULAÇÃO)
    cancelarPedido(id) {
      if (confirm(`[SIMULADO] Tem certeza que deseja cancelar o pedido #${id}?`)) {
        
        // 🛑 REQUISIÇÃO DELETE DESATIVADA
        
        // 3b. Atualiza o frontend removendo o item do array 'pedidos'
        this.pedidos = this.pedidos.filter(pedido => pedido.id !== id);

        // 3c. Exibe a mensagem de sucesso
        this.msg = `[SIMULADO] Pedido #${id} cancelado com sucesso! (DELETE desativado)`;

        // 3d. Faz a mensagem sumir após 3 segundos
        setTimeout(() => {
          this.msg = null;
        }, 3000);
      }
    }
  },

  mounted() {
    this.getPedidos();
  }
}
</script>


<style scoped> /* 🛑 Mudei de <style> para <style scoped> para evitar conflitos */
/* ESTILOS PADRÃO (DESKTOP) */
#dog-table {
  max-width: 1200px;
  margin: 0 auto;
}

#dog-table-heading,
.dog-table-row {
  display: flex;
  width: 100%;
  border-bottom: 1px solid #ccc;
  padding: 10px 0;
  text-align: center;
}

#dog-table-heading {
  font-weight: bold;
  background-color: #f0f0f0;
  border-bottom: 3px solid #333;
}

#dog-table-heading > div, 
.dog-table-row > div {
  flex: 1; 
  padding: 0 5px;
  min-width: 80px;
}

.column-id {
    flex: 0 0 5%;
}

.column-acoes {
    flex: 0 0 20%;
}

.dog-table-row ul {
    list-style: none;
    padding: 0;
    margin: 0;
}

/* 🌟 ESTILOS DE STATUS 🌟 */
.status-solicitado { background-color: #fff3cd; }
.status-empreparo { background-color: #d1ecf1; }
.status-finalizado { background-color: #d4edda; }
.status-cancelado { background-color: #f8d7da; }


/* 🌟 MEDIA QUERY PARA RESPONSIVIDADE (MOBILE/TABLET) 🌟 */
@media (max-width: 768px) {
  
  /* 1. Esconde o cabeçalho da tabela no celular */
  #dog-table-heading {
    display: none;
  }
  
  #dog-table-container {
      padding: 10px; /* Adiciona padding para evitar que encoste nas bordas */
  }

  /* 2. Muda cada linha para ser empilhada (layout de cartão) */
  .dog-table-row {
    flex-direction: column;
    border: 1px solid #ddd;
    margin-bottom: 15px;
    padding: 15px;
    align-items: flex-start;
    text-align: left;
  }

  /* 3. Estiliza cada item da linha para parecer uma seção */
  .dog-table-row > div {
    display: block;
    width: 100%;
    margin-bottom: 8px;
    border-bottom: 1px dashed #eee;
    padding-bottom: 5px;
    min-width: unset; /* Remove min-width problemático */
  }
  
  .dog-table-row > div:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
    margin-top: 10px;
  }

  /* 4. Adiciona rótulos para cada item (usando pseudo-elementos) */
  .column-id::before { content: "Pedido #"; font-weight: bold; display: inline-block; width: 100px; }
  .column-cliente::before { content: "Cliente:"; font-weight: bold; display: inline-block; width: 100px; }
  .column-pao::before { content: "Pão:"; font-weight: bold; display: inline-block; width: 100px; }
  .column-salsicha::before { content: "Salsicha:"; font-weight: bold; display: inline-block; width: 100px; }
  .column-opcionais::before { content: "Opcionais:"; font-weight: bold; display: block; margin-bottom: 5px; }
  
  /* Ajusta os botões e select */
  .column-acoes {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  
  .column-acoes select, .column-acoes button {
      width: 100%;
  }
}
</style>


