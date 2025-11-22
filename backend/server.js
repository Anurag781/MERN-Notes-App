const express = require('express');
const app = express();
require('dotenv').config();

const db = require('./db');
const cors = require("cors");

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

// Import the router files
const userRoutes = require('./routes/userRoutes');
const notesRoutes = require('./routes/notesRoutes');

// Use the routers
app.use('/', userRoutes);
app.use('/notes', notesRoutes);

app.get('/', (req, res) => {
    res.json({ data: 'Server is running' });
});

app.listen(PORT, ()=>{
    console.log('listening on port 3000');
})

module.exports = app;