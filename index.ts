import { prisma } from "./prisma";

const user = await prisma.user.create({
  data: {
    name: `AnkuR ${Math.random() * 1000}`,
  },
}); 

console.log({ user });
