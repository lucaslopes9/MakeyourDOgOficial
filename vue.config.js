// vue.config.js
const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  // Desativa a verificação de linting durante a compilação no servidor de desenvolvimento.
  // Isso resolve o erro "eslintrc format rather than flat config format."
  lintOnSave: false, 
  
  transpileDependencies: true,
  
  // ⚠️ Remova ou Comente o bloco chainWebpack!
  // Este bloco estava forçando o uso do plugin e do arquivo de configuração antigo,
  // o que provavelmente está causando o conflito.
  /*
  chainWebpack: (config) => {
    config.plugin("eslint").use(ESLintPlugin, [
      {
        extensions: ["js", "vue"],
        overrideConfigFile: ".eslintrc.cjs",
      },
    ]);
  },
  */
});