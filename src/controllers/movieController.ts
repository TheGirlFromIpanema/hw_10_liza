import {Response, Request} from "express";
import {movieMongo as service} from "../services/movieServiceMongo.js";

export const tomatoesBetter = async (req: Request, res: Response) => {
    const result = await service.tomatoesBetter();
    res.json(result);
}

export const langRus = async (req: Request, res: Response) => {
    const result = await service.langRus();
    res.json(result);
}

export const genres = async (req: Request, res: Response) => {
    const result = await service.genres();
    res.json(result);
}

export const topAwards = async (req: Request, res: Response) => {
    const result = await service.topAwards();
    res.json(result);
}

export const movieByYear = async (req: Request, res: Response) => {
    const result = await service.movieByYear();
    res.json(result);
}