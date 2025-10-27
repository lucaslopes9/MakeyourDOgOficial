<template>
  <div>
    <TheNavbar :logo_src="logo_src" :alt="app_name" />
    
    <router-view></router-view>
    
    <TheFooter />
  </div>
</template>

<script>
import TheNavbar from "./components/TheNavbar.vue";
import TheFooter from "./components/TheFooter.vue";
// import TheBanner from "./components/TheBanner.vue"; // Removed as it's not used in the template

export default {
  name: "App",
  
  components: {
    TheNavbar,
    TheFooter,
    // TheBanner, // Removed registration for TheBanner
  },
  
  data() {
    return {
      // THIS WAS THE ERROR: Missing the colon, the rest of the string, and the comma.
      // Assuming you wanted to complete the path to a logo file:
      logo_src: "../img/logo.png", 
      
      // 2. CORREÇÃO DE SINTAXE NO OBJETO 'data': 
      //    Removida a vírgula extra e os espaços que causavam problemas de linting.
      app_name: "make your dog"
    };
  }
};
</script>

<style>
/* Aviso: O seletor '#app' geralmente é usado para a div principal que envolve 
   o componente, que pode estar no seu 'index.html'. Se você quer aplicar estilos 
   a este componente, use classes ou o seletor 'div' se não houver outros.
   Mantive o seu código original.
*/
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}

.main-container{
  margin: 50px;
  min-height: 25px;
  border: 1px solid black;

}

h1{
  text-align: center;
  font-size: 42px;
  margin-bottom: 30px;
  color: #222;
}

#footer{
  height: 200px;
  background-color: #222;
  border-top: 4px solid #111;
  color: #CBA033;
  display: flex;
  align-items:center;
  justify-content: center;
  bottom: 0;
  width: 100%;

  }
</style>