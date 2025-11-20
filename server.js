const express = require('express');
const morgan = require('morgan');

// require('dontenv').config();

const PORT = process.env.PORT || 4000;

const app = express()

// ========== Middlewares ==============
app.use(morgan('dev')); // logger
app.use(express.json()); // body parser




// ========== Routes ==============
app.use('/api/user', require('./routes/userRoutes'));


// use this route to setup the API documentation
app.get('/', (req, res) => {
    res.send('Welcome to my API!')
})



app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`)
});