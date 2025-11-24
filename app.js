/*const express = require('express')
const connectDB = require('./db/connection')
const userModel = require('./routes/userRoutes')

const app = express();
app.use(express.json())


connectDB();

const userRoutes = require('./routes/userRoutes')
app.use('/users', userRoutes)


app.listen(3000, () => {
    console.log('http://localhost:3000')
});*/

const express = require('express');
const connectDB = require('./db/connection');
const userRoutes = require('./routes/userRoutes');

const app = express();


connectDB();


app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.set('view engine', 'ejs');

app.use('/users', userRoutes);


app.get('/', (req, res) => {
    res.redirect('/users/list');
});


app.listen(3000, () => {
    console.log('http://localhost:3000');
});
