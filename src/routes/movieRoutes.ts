// 1.	Get data about the movies having imdb rates less than tomatoes viewer rating
// 2.	Get data about the movies on only Russian language
// 3.	Get data about the movies having “Action” and “Comedy” genres
// 4.	***Get titles of two movies having maximal number of awards wins
// 5.	****Group by imdb rating of the movies released on 2010 year with specifying the titles for each rating value


import express from "express";
import * as controller from '../controllers/movieController.js';

export const movieRouter = express.Router();

movieRouter.get('/tomatoesBetter', controller.tomatoesBetter);
movieRouter.get('/langRus', controller.langRus);
movieRouter.get('/genres', controller.genres);
movieRouter.get('/topAwards', controller.topAwards);
movieRouter.get('/movieByYear', controller.movieByYear);
