import { pgSchema, uuid } from "drizzle-orm/pg-core";

// Supabase가 관리하는 auth.users 참조용 (마이그레이션 대상 아님, FK 타입 연결용)
const authSchema = pgSchema("auth");
export const authUsers = authSchema.table("users", {
  id: uuid("id").primaryKey(),
});
