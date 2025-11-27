<template>
<div id="main-banner">
    <h1>Make your dog:</h1>
</div>
</template>


<script>
/**AULA 23 CRIANDO O BANNER */
export default{
    name: "TheBanner"
}
</script>

<style scoped>

#main-banner{
    background-image: url('../assets/dog.jpg');
    /* Centraliza a imagem no container */
    background-position: center; 
    background-size: cover;
    height: 400px; /* Altura ajustada */
    display: flex;
    align-items: center;
    justify-content: flex-start; /* Mantém o conteúdo à esquerda */
}

#main-banner h1{
    color: #fff;
    /* Alinha o título com o resto do seu layout (100px é um exemplo) */
    margin-left: 100px; 
    font-size: 60px;
    background-color: #222;
    padding: 40px;
    /* Certifique-se de que o texto não está centralizado dentro do h1 */
    text-align: left; 
}



@media (max-width: 768px) {
  #main-banner h1{
    margin-left: 20px; /* Reduz drasticamente a margem em tablets */
    font-size: 40px; 
    padding: 20px;
  }


  @media (max-width: 480px) {
  #main-banner h1{
    margin-left: 10px; /* Minimiza a margem em celulares */
    font-size: 30px; 
    padding: 15px;
  }
}

}

</style>