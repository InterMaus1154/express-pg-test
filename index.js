import dotenv from 'dotenv';
import express from 'express';

import pgPromise from "pg-promise";

dotenv.config();

const pgp = pgPromise({});
const db = pgp(process.env.DB_URL);

const app = express();


app.get("/", (req, res) => {
    db.one('SELECT * from pg_user WHERE usename = $1 LIMIT 1', ["gc_root"])
        .then((data) => {
            console.log(data);
            res.send(data);
        })
        .catch((error) => {
            console.log(error);
        })
});

app.listen(3000, '0.0.0.0',() => {
    console.log("Listening on 3000");
});

