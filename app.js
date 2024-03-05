import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import db from './config/dbConfig.js';
import fileUpload from 'express-fileupload';
import authenticateRouter from './router/authenticationRouter.js';
const app = express();
app.use(fileUpload());
app.use(bodyParser.json());
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
    console.log('Connected to MongoDB');
});
app.use(cors());
app.use("/api",authenticateRouter)
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
