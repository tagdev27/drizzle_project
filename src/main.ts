import "dotenv/config";
import { db } from "./drizzle/db";
import { UserTable } from "./drizzle/schema";
import { asc, count, eq, gt, sql } from "drizzle-orm";

async function main() {
    // const user = await db.insert(UserTable).values({
    //     name: "Tayo",
    //     age: 12,
    //     email: "test@test.com"
    // }).returning({
    //     id: UserTable.id,
    // });

    const user = db.query.UserTable.findMany({
        columns: { email: true },
        extras: { lowerCaseName: sql<string>`lower(${UserTable.name})`.as("lowerCaseName") },
        limit: 1,
        offset: 1,
        with: { posts: true },
        // orderBy: asc(UserTable.name)
        orderBy: (table, { asc }) => asc(table.age),
        where: (table, funcs) => funcs.between(table.age, 12, 24),

    })

    const user2 = await db
        .select({
            name: UserTable.name,
            count: count(UserTable.name)
        })
        .from(UserTable)
        .groupBy(UserTable.name)
        .having(columns => gt(columns.count, 1))

    await db.update(UserTable).set({
        age: 12
    }).where(eq(UserTable.name, "Tayo"))
    // console.log(user);

    await db.delete(UserTable).where(eq(UserTable.name, "Tayo"))
}