import express from "express";
import { getMongoDbConnection, initMongoDb } from "./utils/mongodb.js";
import usersRoutes from "./routes/users.js";
const app = express();
const PORT = 8000;

app.use(express.json());

app.use(async (req, res, next) => {
  req.mongoConn = await getMongoDbConnection();
  next();
});
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
app.use("/api/auth", usersRoutes);

app.listen(PORT, async () => {
  await initMongoDb();
  console.log(`Server is running on port ${PORT}...`);
});
