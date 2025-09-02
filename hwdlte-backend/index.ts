import express from "express";
import * as dotenv from 'dotenv';
dotenv.config();
import envConfig from "./utils/env.config";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

async function server() {
    await mongoose.connect(envConfig.DBConnectionString);

    app.listen(envConfig.ExpressPort, () => {
        console.log(`Server is listening on port ${envConfig.ExpressPort}`)
    })
}
server()