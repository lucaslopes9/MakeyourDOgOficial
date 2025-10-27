
<template>
  <div id="nav">
    <router-link to="/" class="logo-url">
      <img src="../assets/CACHORROQUENTE.webp" alt="imagem-do-logo" id="logo" />
    </router-link>

    <div class="nav-links">
      <router-link to="/">Home</router-link>
      <router-link to="/pedidos">Pedidos</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: "Navbar",
  props: ["logo", "alt"],
}
</script>

<style scoped>
#nav {
  background-color: #FCBA03;
  border-bottom: 4px solid #222;
  /* Remova o padding duplicado aqui: padding: 15px 50px; */
  display: flex;
  align-items: center;
  
  /* MUDANÇA ESSENCIAL: Espaça os elementos, jogando o primeiro para a esquerda e o último para a direita */
  justify-content: space-between; 
  
  background-color: #333;
  padding: 15px; /* Use o padding aqui */
}



#nav a {
  color:  #FCBA03;
  text-decoration: none;
  margin-right: 20px;
  font-weight: bold;
}

#nav a.router-link-exact-active {
  color: #FCBA03;
}

.logo-url{
  margin: auto;
  margin-left:0;
}

#logo {
  width: 50px;
  height: auto;
}

#nav a:hover{
  color:#fff;
}
</style>