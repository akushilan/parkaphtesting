import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./config/db.js";
import app from "./app.js";

dotenv.config();

const PORT = process.env.PORT || 3232;

connectDB().then(() => {
  console.log("TRYING TO CONNECT TO SERVER...");
  app.listen(PORT, () => {
    console.log("SERVER IS ONLINE AT", PORT);
  });
}).catch((error) => {
  console.log("SERVER FAILED", error);
  process.exit(1);
});
