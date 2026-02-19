// craco.config.js
const { InjectManifest } = require('workbox-webpack-plugin');

module.exports = {
  webpack: {
    configure: (webpackConfig, { env, paths }) => {
      if (env === 'production') {
        // Remover qualquer configuração existente do Workbox
        webpackConfig.plugins = webpackConfig.plugins.filter(
          plugin => plugin.constructor.name !== 'InjectManifest'
        );

        // Adicionar com a configuração correta
        webpackConfig.plugins.push(
          new InjectManifest({
            swSrc: './src/service-worker.js',
            swDest: 'service-worker.js',
            exclude: [/\.map$/, /asset-manifest\.json$/, /LICENSE/],
            maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
            compileSrc: true, // Compilar o service worker
            injectionPoint: 'self.__WB_MANIFEST', // Ponto de injeção explícito
          })
        );
      }
      return webpackConfig;
    },
  },
};