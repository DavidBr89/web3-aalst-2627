import { prisma } from "../../shared/lib/prisma.ts";

export const getByUserId = (userId: number) => {
  return prisma.registration.findMany({
    where: { userId },
    include: {
      event: true,
    },
  });
};

export const create = (userId: number, eventId: number) => {
  return prisma.event.update({
    where: {
      id: eventId,
      availableSeats: { gt: 0 },
    },
    data: {
      availableSeats: {
        decrement: 1,
      },
      registrations: {
        create: {
          userId,
        },
      },
    },
    include: {
      registrations: {
        where: {
          userId,
        },
      },
    },
  });
};

export const remove = async (id: number, userId: number) => {
  const registration = await prisma.registration.delete({
    where: { id, userId },
  });

  await prisma.event.update({
    where: { id: registration.eventId },
    data: {
      availableSeats: { increment: 1 },
    },
  });

  return registration;
};
