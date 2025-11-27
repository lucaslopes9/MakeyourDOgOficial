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
/* ESTILOS PADRÃO (DESKTOP) - LOGO ESQUERDA, LINKS DIREITA */
#nav {
  background-color: #333; /* Cor de fundo principal */
  border-bottom: 4px solid #222;
  display: flex;
  
  /* 🌟 CORREÇÃO: Garante o alinhamento central vertical */
  align-items: center; 
  
  /* 🌟 CORREÇÃO: Coloca logo em um canto e links no outro */
  justify-content: space-between; 
  
  padding: 15px; 
  
  /* Adicionado para fixar no topo, como corrigimos anteriormente */
  position: fixed; 
  top: 0;
  width: 100%;
  z-index: 1000;
}


#nav a {
  color: #FCBA03;
  text-decoration: none;
  margin-right: 20px;
  font-weight: bold;
}

#nav a.router-link-exact-active {
  color: #FCBA03;
}

.logo-url{
  /* Garante que o logo fique na extremidade esquerda */
  margin-right: auto;
}

#logo {
  width: 50px;
  height: auto;
}

#nav a:hover{
  color:#fff;
}


/* 🌟 MEDIA QUERY PARA TELAS PEQUENAS (Celulares) 🌟 */
@media (max-width: 600px) {
  #nav {
    flex-direction: column; /* Empilha verticalmente no celular */
    align-items: center;
    padding: 10px 0; /* Ajusta o padding verticalmente no celular */
  }

  .nav-links {
    display: flex;
    margin-top: 10px;
    width: 100%;
    justify-content: center;
  }
  
  #nav a {
    margin: 0 10px;
    font-size: 0.9em;
  }

  .logo-url{
    /* Remove a margem auto para centralizar o logo */
    margin: 0; 
  }
}
</style>