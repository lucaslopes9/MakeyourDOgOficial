<template>
  <div class="main-container">
    <h1>Gerenciar pedidos</h1>
    
    <Dashboard/> 

  </div>
</template>

<script>

// Ajustando a importação para o nome do componente singular (Dashboard)
import Dashboard from "../components/Dashboards.vue";

export default {
  name: "PedidosView",
  // 🐛 CORREÇÃO: Usar dois-pontos (:) para atribuir o objeto de opções
  components: {
    // 💡 IMPORTANTE: A key deve ser 'Dashboard' (nome no template) e o valor é o componente importado
    Dashboard
  }
};
</script>

<style scoped>
/* Adicione estilos específicos para esta view aqui */
.main-container {
  padding: 20px;
}
h1 {
  text-align: center;
  margin-bottom: 30px;
}
</style>