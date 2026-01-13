module.exports = function (api) {
    api.cache(true);
    return {
      presets: ['babel-preset-expo'],
      plugins: [
        // Adiciona suporte ao expo-router com caminhos customizados
        [
          'expo-router/babel',
          {
            // Diz ao expo-router onde está a pasta "app"
            unstable_routesPath: './src/app',
          },
        ],
        // Suporte a paths personalizados (@)
        [
          'module-resolver',
          {
            alias: {
              '@': './src',
            },
          },
        ],
      ],
    };
  };
  