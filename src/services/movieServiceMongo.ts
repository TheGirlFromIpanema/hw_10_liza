import {Movie} from "../model/model.js";


export class MovieServiceImplMongo {


    async genres() {
        const result = await Movie.find({
            genres: {$all: ["Action", "Comedy"]}
        });
        return Promise.resolve(result);
    }

    async langRus() {
        const result = await Movie.find({languages: ["Russian"]});
        return Promise.resolve(result);
    }

    async movieByYear() {
        const result = await Movie.aggregate([
            {$match: {year: 2010}},
            {
                $group: {
                    _id: "$imdb.rating",
                    titles: {$push: "$title"}
                }
            },
            {$sort: {_id: -1}}
        ]);
        return Promise.resolve(result);
    }

    async tomatoesBetter() {
        const result = await Movie.find({
            $expr: {$lt: ["$imdb.rating", "$tomatoes.viewer.rating"]}
        });
        return Promise.resolve(result);
    }

    async topAwards() {
        const result = await Movie.find({})
            .sort({"awards.wins": -1})
            .limit(2)
            .select({title: 1, "awards.wins": 1});
        return Promise.resolve(result);
    }

}

export const movieMongo = new MovieServiceImplMongo();