module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@assets': './src/assets',
          "@modules": "./src/modules",
          "@navigation": "./src/navigation",
          "@store": "./src/store",
          "@components": "./src/components",
          "@utils": "./src/utils",
          "@styles": "./src/styles"
        }
      }
    ],
    'react-native-worklets/plugin'
  ]
};
