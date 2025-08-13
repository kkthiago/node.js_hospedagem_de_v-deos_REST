import { sql } from "./db.js";

//sql`
//  DROP TABLE IF EXISTS videos;`
//  .then(() =>{
//    console.log("Tabela removida com sucesso!");
//  })

sql`
  CREATE TABLE videos (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    url TEXT NOT NULL,
    duration INTEGER
  );`.then(() => {
  console.log("Tabela criada com sucesso!");
});
