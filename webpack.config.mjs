// const path = require('path');
// const HtmlWebpackPlugins = require('html-webpack-plugin');
import path from 'path';
import {fileURLToPath} from 'url';
import HtmlWebpackPlugin from 'html-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default{
    entry: './src/index.js',
    output:{
        path:path.resolve(__dirname,'dist'),
        filename: 'bundle.js',
        clean: true,
        publicPath:'/'
    },
    mode: 'development',
    devtool: 'inline-source-map',
    devServer:{
        static:'./dist',
        port:3000,
        open:true,
        historyApiFallback: true,
    },
    module:{
        rules:[
            {
                test:/\.(js|jsx)$/,
                exclude: /node_modules/,
                type: 'javascript/auto',
                use: 'babel-loader',
            },
            {
                test:/\.s[ac]ss$/i,
                use: [
                    'style-loader',
                    'css-loader',
                    'sass-loader',
                ],
            },
            {
                test:/\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resourse'
            },
        ]
    },
    resolve:{
        extensions: ['.js', '.jsx'],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './public/index.html',
            mainFields: ['browser', 'module', 'main'],
        })
    ]
}