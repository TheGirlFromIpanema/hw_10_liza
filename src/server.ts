import express from "express"
import {errorHandler} from "./errorHandler/errorHandler.ts";
import morgan from "morgan";
import * as fs from "node:fs";
import {PORT} from "./config/confiq.js";
import {movieRouter} from "./routes/movieRoutes.js";

export const launchServer = () => {
    const app = express();
    app.listen(PORT, () => console.log(`Server runs at http://localhost:${PORT}`));
    const logStream = fs.createWriteStream('logs.txt', {flags: "a"});
    //=========Middleware=============
    app.use(express.json());
    app.use(morgan("dev"));
    app.use(morgan('combined', {stream: logStream}));
    //=============Router=============

    app.use('/movie', movieRouter);

    app.use((req, res) => {
        res.status(404).send("Page not found")
    })

    //=====ErrorHandler==========

    app.use(errorHandler)
}