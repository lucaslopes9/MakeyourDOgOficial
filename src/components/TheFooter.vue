<template>
 <footer class="footer">
    <p>faça seu dog &copy2025</p>
 </footer>
</template>

<script>
export default {
  name: "TheFooter",
};
</script>

<style scoped>

 .footer {
  color: #FCBA03;
  height: 200px;
  background-color: #222;
  border-top: 4px solid #111;
  color: #FFF; /* Use um código de cor válido, como branco */
  display: flex;
  align-items: center;
  justify-content: center;
  
  /* 🌟 MUDANÇA ESSENCIAL 🌟 */
  
  bottom: 0;
  
  width: 100%;
}

/* 🌟 REGRA ADICIONADA: Seleciona o parágrafo dentro do footer e aplica a cor desejada 🌟 */
.footer p {
  
  color: #FCBA03;
  font-weight: bold; /* Adicionado para destacar */
}
/* Adicione seu estilo aqui, se necessário */
</style>
