import { fastify } from "fastify";
import { DatabasePostgres } from "./database-postgres.js";

const server = fastify();
const database = new DatabasePostgres();

server.post("/videos", async (request, reply) => {
  const { title, description, url, duration } = request.body;
  await database.create({
    title,
    description,
    url,
    duration,
  });
  console.log(database.list());
  return reply.status(201).send({
    message: "Vídeo criado com sucesso!",
  });
});

server.get("/videos", async (request, reply) => {
  const search = request.query.search;
  console.log(search);

  const videos = await database.list(search);
  console.log(videos);

  if (videos.length === 0) {
    return reply.status(404).send({
      message: "Nenhum vídeo encontrado!",
    });
  }

  return reply.status(200).send({
    videos,
    message: "Lista de vídeos retornada com sucesso!",
  });
});

server.put("/videos/:id", async (request, reply) => {
  const videoId = request.params.id;
  const { title, description, url, duration } = request.body;

  await database.update(videoId, {
    title,
    description,
    url,
    duration,
  });

  return reply.status(204).send();
});

server.delete("/videos/:id", async (request, reply) => {
  const videoId = request.params.id;
  await database.delete(videoId);
  return reply.status(204).send();
});

server.listen({
  port: 3333,
});
