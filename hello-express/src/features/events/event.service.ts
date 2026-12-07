import { prisma } from "../../shared/lib/prisma.ts";

export const getAllEventsService = () => {
  return prisma.event.findMany({
    select: {
      id: true,
      title: true,
      capacity: true,
      registrations: true,
    },
    // include: {
    //   registrations: true,
    // },
  });
};
