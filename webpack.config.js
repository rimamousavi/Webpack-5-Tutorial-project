const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { plugins } = require("./postcss.config");

module.exports = {
  mode: "production",
  entry: {
    index: "./src/index.tsx",
    news: "./src/news.ts",
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
  },
  optimization: {
    splitChunks: {
      chunks: "all",
      cacheGroups: {
        vendors: {
          test: /[\\/]node_modules[\\/]/,
          name: "vendors",
          chunks: "all",
        },
      },
    },
  },
  output: {
    filename: "[name].[contenthash].js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
    publicPath: "/",
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader", "postcss-loader"], // لودرها (ترتیب مهم است!)
      },
      {
        test: /\.(png|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      title: "صفحه اصلی",
      filename: "index.html",
      template: "./src/template.html",
      chunks: ["index"],
    }),
    new HtmlWebpackPlugin({
      title: "صفحه اخبار",
      filename: "news.html",
      template: "./src/template.html",
      chunks: ["news"],
    }),
  ],
  devServer: {
    static: "./dist",
    port: 3000,
    open: true,
    hot: true,
  },
};
