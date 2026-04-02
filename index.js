require('dotenv').config()

const express = require('express')

const app = express()

const port = 4000

app.get('/', (req,res )=> {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('Twitter endpoint')
})

app.get('/login', (req, res) => {
    res.send('<h1> please login at theoneandonly.com </h1>')
})

app.get('/signup', (req, res) => {
    res.send('<h1> please signup at theoneandonly.com </h1>')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listenting at port ${port}`);
})