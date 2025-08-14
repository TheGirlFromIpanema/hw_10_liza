import * as mongoose from "mongoose";

export const Movie = mongoose.model("movies", new mongoose.Schema({}, { strict: false }));