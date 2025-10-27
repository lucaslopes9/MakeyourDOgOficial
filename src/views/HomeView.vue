<template>
  <TheBanner/>
  <div class="home-content"> 
    <p>Banner</p>
    <TheDogForms/>
    
    <h1 class="main-container">monte o seu dog:</h1>

    <p>formulario</p>
  </div>
</template>

<script>

// 1. PASSO ESSENCIAL: IMPORTAR O COMPONENTE
import TheBanner from '../components/TheBanner.vue'


import TheDogForms from '../components/TheDogForms.vue';

export default {
  name: 'Homeview.vue',
  // CORREÇÃO: Adicionei os dois pontos (:) para definir o objeto components
  components: { 
    TheBanner,
    TheDogForms
  } // É sempre bom nomear o componente
  // Seu código JavaScript (data, methods, components, etc.) vai aqui
}
</script>

<style scoped>
/* Seu CSS vai aqui */
</style>