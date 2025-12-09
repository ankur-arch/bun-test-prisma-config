import { PrismaClient } from "./generated/prisma/client";
// import { BunPostgresAdapter } from "@abcx3/prisma-bun-adapter";

// const adapter = new BunPostgresAdapter({
//   connectionString: process.env.DATABASE_URL!,
//   maxConnections: 20,
// });

// const prisma = new PrismaClient({
//   adapter: adapter,
// });

// export { prisma };

import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

export const prisma = new PrismaClient({
  adapter,
});
