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
    };
  },

  methods: {
    // FUNÇÃO CORRIGIDA: Usa o caminho relativo para o arquivo estático no Vercel
    async getIngredientes(){
      try {
        // 💡 CORREÇÃO: Busca o JSON na raiz do projeto (pasta public/)
        const req = await fetch("/hotdogs.json");
        
        if (!req.ok) {
            throw new Error('Erro ao carregar hotdogs.json');
        }

        const data = await req.json();

        // NOVO: Acessa o array correto dentro do objeto JSON
        const ingredientsData = data.hotDogIngredients;

        const baseIngredients = ingredientsData.filter(i => i.category === 'Base');
        
        // Filtros originais (salsicha e pão são bases)
        this.paes = baseIngredients.filter(i => i.name.toLowerCase().includes('pão'));
        this.salsichas = baseIngredients.filter(i => i.name.toLowerCase().includes('salsicha'));
        
        // Opcionais são os demais que não são Base
        this.opcionaisData = ingredientsData.filter(i => i.category !== 'Base');

      } catch (error) {
        console.error("Erro ao carregar ingredientes:", error);
        this.msg = "Não foi possível carregar os ingredientes. Verifique se o hotdogs.json está na pasta public.";
        this.msgType = 'error';
        setTimeout(() => this.msg = null, 5000); // Limpa o erro
      }
    },
    
    // FUNÇÃO CORRIGIDA: Desativa a tentativa de POST
    async createDog() {
      // Cria o objeto do pedido (mantido)
      const dog = {
        nome: this.nome,
        pao: this.pao,
        salsicha: this.salsicha,
        opcionais: Array.from(this.opcionais),
        status: this.status
      };

      // 🛑 REQUISIÇÃO POST DESATIVADA: Arquivos estáticos no Vercel não aceitam escrita.
      
      // Simulação de sucesso
      const simulatedId = Math.floor(Math.random() * 10000);
      
      this.msg = `[SIMULADO] Pedido de ${dog.nome} (Nº ${simulatedId}) realizado com sucesso! (POST desativado no Vercel estático).`; 
      this.msgType = 'success';

      // 4. LIMPEZA
      this.nome = null;
      this.pao = null;
      this.salsicha = null;
      this.opcionais = [];

      // 5. Limpa a mensagem após 10 segundos
      setTimeout(() => this.msg = null, 10000); 
    }
  },
  
  mounted(){
    this.getIngredientes()
  }
};
</script>

<style scoped>
/* ESTILOS PADRÃO (DESKTOP) */
#dog-forms {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}



/* 🌟 MEDIA QUERY PARA RESPONSIVIDADE (CELULARES) 🌟 */
@media (max-width: 500px) {
  #dog-forms {
    max-width: 95%; /* Ocupa 95% da tela para deixar uma pequena margem */
    padding: 15px;
    margin: 20px auto; /* Mantém centralizado horizontalmente e adiciona margem vertical */
  }

}

  /* ... o resto dos estilos responsivos ... */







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

/* 🌟 MEDIA QUERY PARA RESPONSIVIDADE (CELULARES) 🌟 */
@media (max-width: 500px) {
  #dog-forms {
    /* Permite que o formulário ocupe quase toda a largura em telas estreitas */
    max-width: 90%; 
    padding: 15px;
    margin: 0 auto;
  }

  /* Garante que o texto da label não fique muito grande no celular */
  .input-container label {
    font-size: 0.95em; 
  }
  
  /* Ajusta o padding para telas estreitas */
  .checkbox-container {
      padding-right: 10px;
  }
}
</style>