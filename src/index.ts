import { Elysia } from "elysia";
import { userRoutes } from "./routes/users";

const app = new Elysia()
  .onError(({ code, error, set }) => {
    if (code === "VALIDATION") {
      set.status = 400;
      return { success: false, message: error.message };
    }
    if (code === "NOT_FOUND") {
      set.status = 404;
      return { success: false, message: "Route not found" };
    }
    set.status = 500;
    return { success: false, message: "Internal server error" };
  })
  .use(userRoutes)
  .listen(3000);

console.log(`Server running at http://localhost:${app.server?.port}`);
