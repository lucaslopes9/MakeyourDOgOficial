<template>
  <div>
    <TheNavbar :logo_src="logo_src" :alt="app_name" />
    
    <router-view class="main-content-push"></router-view>
    
    <TheFooter />
  </div>
</template>

<script>
import TheNavbar from "./components/TheNavbar.vue";
import TheFooter from "./components/TheFooter.vue";

export default {
  name: "App",
  
  components: {
    TheNavbar,
    TheFooter,
  },
  
  data() {
    return {
      // 💡 Caminho para o logo, use sempre a pasta 'assets' ou 'public' conforme o projeto
      logo_src: "../assets/CACHORROQUENTE.webp", 
      
      app_name: "make your dog"
    };
  }
};
</script>

<style>
/* 🛑 CORREÇÃO ESSENCIAL: Reseta o CSS padrão do navegador */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box; 
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  /* Não defina margens aqui que possam interferir no Navbar */
}

/* 🌟 CORREÇÃO: Adiciona padding ao conteúdo principal para descer abaixo do Navbar fixo */
.main-content-push {
  padding-top: 80px; 
  /* Aplicamos um padding horizontal MUITO pequeno como base */
  padding-left: 5px; 
  padding-right: 5px; 
  min-height: calc(100vh - 200px); 
}

.main-container{
  margin: 50px;
  /* Removida a borda para não quebrar o layout */
}

h1{
  text-align: center;
  font-size: 42px;
  margin-bottom: 30px;
  color: #222;
}

/* 🛑 RECOMENDADO: Remover o estilo do footer duplicado daqui. Ele deve estar apenas no TheFooter.vue */
/*
#footer{
  ...
}
*/
</style>