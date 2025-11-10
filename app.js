const connectDB = require('./db/connect')
const express = require('express');
const app = express();
const tasks = require('./routes/tasks');
require('dotenv').config()

app.use(express.json());

app.get('/hello', (req, res) => {
    res.send('task manager app');
});
app.use('/api/v1/tasks', tasks);

const port = 3000;
const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI);
        app.listen(port, console.log(`app listening on http://localhost:${port}`));
    } catch (error) {
        console.log(error);
    }
}

start();