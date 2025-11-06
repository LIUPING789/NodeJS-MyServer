
//1.引入express模块
const express = require('express');
const history = require('connect-history-api-fallback');

//2.创建应用
const app = express();

//3.使用资源

app.use(history());
app.use(express.static(__dirname + '/static'));

//4.监听端口
app.get('/person', (req, res) => {
    res.send({
        name: '张三',
        age: 25,
    });
});

//5.启动服务器监听端口
app.listen(3000, (err) => {
    if (!err) console.log('服务器启动成功！');
});