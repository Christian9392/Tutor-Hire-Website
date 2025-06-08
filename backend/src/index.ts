import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./data-source";
import cors from "cors";
const app = express();
const PORT = process.env.PORT || 3001;
import userRoutes from "./routes/user.routes";
import apiRoutes from "./routes/api.routes";
import courseRoutes from "./routes/course.routes";
import candidateRoutes from "./routes/candidate.routes";
import applicationRoutes from "./routes/application.routes";
import applicationReviewRoutes from "./routes/application-review.routes";

app.use(cors());
app.use(express.json());
app.use("/api/user", userRoutes);
app.use("/api/course", courseRoutes);
app.use("/api/candidate", candidateRoutes)
app.use("/api/application", applicationRoutes)
app.use("/api/application-review", applicationReviewRoutes)
// app.use("/api", apiRoutes);


AppDataSource.initialize()
  .then(() => {
    console.log("Data Source has been initialized!");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) =>
    console.log("Error during Data Source initialization:", error)
  );
