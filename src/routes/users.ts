import { Elysia, t } from "elysia";
import { db } from "../db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";

export const userRoutes = new Elysia({ prefix: "/users" })
  .get("/", async () => {
    const data = await db.select().from(users);
    return { success: true, data };
  })

  .get("/:id", async ({ params, error }) => {
    const [user] = await db.select().from(users).where(eq(users.id, Number(params.id)));
    if (!user) return error(404, { success: false, message: "User not found" });
    return { success: true, data: user };
  })

  .post("/", async ({ body }) => {
    const [result] = await db.insert(users).values(body);
    const [created] = await db.select().from(users).where(eq(users.id, result.insertId));
    return { success: true, data: created };
  }, {
    body: t.Object({
      name: t.String({ minLength: 1 }),
      email: t.String({ format: "email" }),
    }),
  })

  .put("/:id", async ({ params, body, error }) => {
    const [existing] = await db.select().from(users).where(eq(users.id, Number(params.id)));
    if (!existing) return error(404, { success: false, message: "User not found" });
    await db.update(users).set(body).where(eq(users.id, Number(params.id)));
    const [updated] = await db.select().from(users).where(eq(users.id, Number(params.id)));
    return { success: true, data: updated };
  }, {
    body: t.Object({
      name: t.Optional(t.String({ minLength: 1 })),
      email: t.Optional(t.String({ format: "email" })),
    }),
  })

  .delete("/:id", async ({ params, error }) => {
    const [existing] = await db.select().from(users).where(eq(users.id, Number(params.id)));
    if (!existing) return error(404, { success: false, message: "User not found" });
    await db.delete(users).where(eq(users.id, Number(params.id)));
    return { success: true, message: "User deleted" };
  });
