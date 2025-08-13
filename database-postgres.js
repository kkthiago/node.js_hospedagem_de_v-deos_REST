import { randomUUID } from "node:crypto";
import { sql } from "./db.js";

export class DatabasePostgres {
  #videos = new Map();

  async create(video) {
    const videoId = randomUUID();

    await sql`insert into videos ( id, title, description, url, duration) values (${videoId}, ${video.title}, ${video.description}, ${video.url}, ${video.duration})`;
  }

  async list(search = "") {
    let videos;

    if (search) {
      videos =
        await sql`select * from videos where title ilike ${`%${search}%`}`;
    } else {
      videos = await sql`select * from videos`;
    }

    return videos;
  }

  async update(id, video) {
    const { title, description, url, duration } = video;

    await sql`update videos set title = ${title}, description = ${description}, url = ${url}, duration = ${duration} WHERE id = ${id}`;
  }

  async delete(id) {
    const { title, description, url, duration } = video;
    await sql`delete from videos where id = ${id}`;
  }
}
