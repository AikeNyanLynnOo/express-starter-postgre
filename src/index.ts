import express from "express";
import dotenv from "dotenv";
import { PrismaClient } from "./generated/prisma";

dotenv.config();
const app = express();
const prisma = new PrismaClient();

app.use(express.json());

app.get("/", (_req, res) => res.send("Hello — Express + Prisma"));

app.get("/users", async (_req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

app.post("/users", async (req, res) => {
  const { email, name } = req.body;
  const user = await prisma.user.create({ data: { email, name } });
  res.status(201).json(user);
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Server listening on ${port}`));
