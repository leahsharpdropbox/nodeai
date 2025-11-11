const connectDB = require('./db/connect')
const express = require('express');
const app = express();
const tasks = require('./routes/tasks');
require('dotenv').config()
const notFound = require('./middlewares/not-found')
const errorHandlerMiddleware = require('./middlewares/error-handler')

app.use(express.static('./public'))

app.use(express.json());


app.use('/api/v1/tasks', tasks);

app.use(notFound);
app.use(errorHandlerMiddleware)

const port = process.env.PORT || 3000
const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI);
        app.listen(port, console.log(`app listening on http://localhost:${port}`));
    } catch (error) {
        console.log(error);
    }
}

start();