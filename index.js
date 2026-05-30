require('dotenv').config
const express = require('express');
const app = express();
const port = 4000;

app.get('/', (req, res) => {
    res.send('Hello kakke!');
});

app.get('/linkedin', (req,res)=>{
    res.send('param7015')
})

app.get('/gmail', (req,res)=>{
    res.send('param7015gamail.com')
})
app.get('/github', (req,res)=>{
    res.send('param7015github.com')
})

app.get('/pass', (req,res)=>{
    res.send('457895416')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`);
});