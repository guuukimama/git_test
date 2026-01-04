const path = require("path");

module.exports = {
  mode: "development",
  entry: "./src/index.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
  },
  devServer: {
    static: {
      directory: path.resolve(__dirname, "dist"), // 公開するディレクトリ
    },
    compress: true, // gzip圧縮を有効にする
    port: 8080, // 起動ポート (デフォルトは8080)
    open: true, // サーバー起動時にブラウザを自動で開く
    hot: true, // ホットモジュールリプレイスメント(HMR)を有効にする
  },
};
