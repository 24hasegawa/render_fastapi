const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

io.on('connection', (socket) => {
    socket.on('chat message', (data) => {
        const msg = (typeof data === 'object') ? data.msg : data;
        const name = (typeof data === 'object') ? data.name : '匿名';

        io.emit('chat message', { name: name, msg: msg });

        if (msg === 'おみくじ' || msg === '/omikuji') {
            const list = [
                "大吉！素晴らしい幸運が舞い込むでしょう。",
                "中吉！努力が実を結び、良い結果が待っています。",
                "小吉！ちょっとした幸運があなたの元にやってきます。",
                "吉！安定した幸せな日々が続くでしょう。",
                "末吉！努力が実り始め、良い方向に進む時期です。",
                "凶。悪いことが起こるかもしれませんが、気を引き締めてください。",
                "小凶。注意が必要な日です。慎重に行動しましょう。",
                "大凶。厳しい状況が訪れるかもしれませんが、乗り越えましょう。"
            ];
            io.emit('chat message', { name: '🤖 おみくじBot', msg: list[Math.floor(Math.random() * list.length)] });
        }
    });
});

http.listen(process.env.PORT || 3000);