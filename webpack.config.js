const path = require('path')
const { VueLoaderPlugin } = require('vue-loader')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')

const isProd = process.env.NODE_ENV === 'production' || process.argv.includes('--mode=production') || process.argv.includes('production')

module.exports = (env, argv) => {
  const production = (argv && argv.mode === 'production') || isProd

  return {
    entry: path.resolve(__dirname, 'src/main.ts'),
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: production ? 'js/[name].[contenthash:8].js' : 'js/[name].js',
      assetModuleFilename: 'assets/[name].[hash:8][ext]',
      publicPath: './',
      clean: true,
    },
    resolve: {
      extensions: ['.ts', '.js', '.vue', '.json'],
      alias: {
        vue$: 'vue/dist/vue.esm.js',
        '@': path.resolve(__dirname, 'src'),
      },
    },
    module: {
      rules: [
        {
          test: /\.vue$/,
          loader: 'vue-loader',
        },
        {
          test: /\.ts$/,
          loader: 'ts-loader',
          exclude: /node_modules/,
          options: {
            appendTsSuffixTo: [/\.vue$/],
            transpileOnly: true,
          },
        },
        {
          test: /\.scss$/,
          oneOf: [
            {
              resourceQuery: /module/,
              use: [
                production ? MiniCssExtractPlugin.loader : 'vue-style-loader',
                {
                  loader: 'css-loader',
                  options: {
                    modules: {
                      localIdentName: '[local]--[hash:base64:5]',
                    },
                  },
                },
                {
                  loader: 'sass-loader',
                  options: {
                    additionalData: `
                      @use "@/styles/variables" as *;
                      @use "@/styles/mixins" as *;
                    `,
                  },
                },
              ],
            },
            {
              use: [
                production ? MiniCssExtractPlugin.loader : 'vue-style-loader',
                'css-loader',
                {
                  loader: 'sass-loader',
                  options: {
                    additionalData: `
                      @use "@/styles/variables" as *;
                      @use "@/styles/mixins" as *;
                    `,
                  },
                },
              ],
            },
          ],
        },
        {
          test: /\.css$/,
          use: [
            production ? MiniCssExtractPlugin.loader : 'vue-style-loader',
            'css-loader',
          ],
        },
        {
          test: /\.(png|jpe?g|gif|svg|webp)$/i,
          type: 'asset/resource',
        },
        {
          test: /\.(woff2?|eot|ttf|otf)$/i,
          type: 'asset/resource',
        },
      ],
    },
    plugins: [
      new VueLoaderPlugin(),
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, 'public/index.html'),
        filename: 'index.html',
      }),
      ...(production
        ? [
            new MiniCssExtractPlugin({
              filename: 'css/[name].[contenthash:8].css',
            }),
          ]
        : []),
    ],
    devServer: {
      static: {
        directory: path.resolve(__dirname, 'dist'),
      },
      port: 8080,
      hot: true,
      open: false,
      historyApiFallback: true,
      client: {
        overlay: true,
      },
    },
    devtool: production ? 'source-map' : 'eval-cheap-module-source-map',
    performance: {
      hints: false,
    },
  }
}
