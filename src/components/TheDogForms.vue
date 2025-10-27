<template>
  <div>
    
    <Message :msg="msg" v-if="msg" />

    <h1>monte seu dog:</h1>

    <form id="dog-forms" @submit.prevent="createDog">

      <div class="input-container">
        <label for="nome">DIGITE O NOME COMPLETO</label>
        <input type="text" name="nome" id="nome" v-model="nome" placeholder="Digite seu nome">
      </div>

      <div class="input-container">
        <label for="pao">1. Escolha o seu pão:</label>
        <select name="pao" id="pao" v-model="pao">
          <option value="" disabled>Selecione o seu pão</option>
          <option v-for="item in paes" :key="item.id" :value="item.name">
            {{ item.name }}
          </option>
        </select>
      </div>

      <div class="input-container">
        <label for="salsicha">2. Escolha a salsicha:</label>
        <select name="salsicha" id="salsicha" v-model="salsicha">
          <option value="" disabled>Selecione a salsicha</option>
          <option v-for="item in salsichas" :key="item.id" :value="item.name">
            {{ item.name }}
          </option>
        </select>
      </div>

      <div id="opcionais-container" class="input-container">
        <label id="opcionais-title">3. Selecione os Opcionais:</label>
        <div class="checkbox-container" v-for="item in opcionaisData" :key="item.id">
          <input type="checkbox" :id="item.id" :value="item.name" v-model="opcionais">
          <label :for="item.id">{{ item.name }}</label>
          <span v-if="!item.available" style="color: red; margin-left: 10px;">(Indisponível)</span>
        </div>
      </div>

      <div class="input-container">
        <button type="submit" class="submit-btn">
          Criar Meu Dog!
        </button>
      </div>
    </form>
  </div>
</template>

<script>
import Message from './Message.vue';

export default {
  name: 'TheDogForms',
  // 3. CORREÇÃO: Bloco components movido para dentro do export default
  components: {
    Message
  },
  data() {
    return {
      nome: null,
      pao: null,
      salsicha: null,
      opcionais: [],
      status: "solicitado",
      msg: null,      // Mensagem de feedback (texto)
      msgType: null,  // Tipo de mensagem ('success' ou 'error')
      
      paes: [], 
      salsichas: [], 
      opcionaisData: [], 
      msg: null
    };
  },

  // aula 28
  
  methods: {
    async getIngredientes(){
      // ... (getIngredientes está correto)
      try {
        const req = await fetch("http://localhost:3000/hotDogIngredients");
        const data = await req.json();

        const baseIngredients = data.filter(i => i.category === 'Base');
        this.paes = baseIngredients.filter(i => i.name.toLowerCase().includes('pão'));
        this.salsichas = baseIngredients.filter(i => i.name.toLowerCase().includes('salsicha'));
        this.opcionaisData = data.filter(i => i.category !== 'Base');

      } catch (error) {
        console.error("Erro ao carregar ingredientes:", error);
        this.msg = "Não foi possível carregar os ingredientes. Verifique o JSON Server.";
        this.msgType = 'error';
      }
    },
    
    async createDog() {
      // Cria o objeto do pedido
      const dog = {
        nome: this.nome,
        pao: this.pao,
        salsicha: this.salsicha,
        opcionais: Array.from(this.opcionais), // Boa prática
        status: this.status
      };

      const dataJson = JSON.stringify(dog);
      
      try {
        const req = await fetch("http://localhost:3000/registeredDog", {
          method: "POST",
          // CORREÇÃO: Header deve ser "Content-Type" (com 'C' e 'T' maiúsculos, embora JSON Server seja flexível)
          headers: { "Content-Type": "application/json" }, 
          body: dataJson
        }); 

        const res = await req.json(); 

        this.msg = "Pedido N ${res.id} realizado com sucesso";

        // 2. LÓGICA DE MENSAGEM: Exibir sucesso ou erro
        if (req.ok) {
            this.msg = `Pedido de ${res.nome} (Nº ${res.id}) realizado com sucesso!`; 
            this.msgType = 'success';
        } else {
            this.msg = "Erro ao processar o pedido. Tente novamente.";
            this.msgType = 'error';
        }
        
      } catch (error) {
          console.error("Erro ao enviar o pedido:", error);
          this.msg = "Erro de conexão ao enviar o pedido. Verifique seu JSON Server.";
          this.msgType = 'error';
      }

      // 4. LIMPEZA: Unificada e correta
      this.nome = null;
      this.pao = null;
      this.salsicha = null;
      this.opcionais = []; // Limpar array

      // 5. Limpa a mensagem após 5 segundos
      setTimeout(() => this.msg = null, 5000);
    }
  },
  
  mounted(){
    this.getIngredientes()
  }
};
</script>

<style scoped>
/* (Estilos CSS omitidos e estão corretos) */
#dog-forms {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.input-container {
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
}

label {
  font-weight: bold;
  margin-bottom: 5px;
}

select, input[type="text"] {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

/* Estilos para os opcionais */
#opcionais-title {
    margin-bottom: 10px;
}

.checkbox-container {
  display: flex;
  align-items: center;
  margin-bottom: 5px;
}

.checkbox-container label {
  font-weight: normal;
  margin: 0;
  margin-left: 8px;
}

.submit-btn {
  background-color: #f7d047;
  color: #333;
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.3s;
}

.submit-btn:hover {
  background-color: #f5bc00;
}
</style>