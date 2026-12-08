import type { Prisma } from "../../generated/prisma/client.ts";
import { prisma } from "../../shared/lib/prisma.ts";
import type { EventQuery } from "./event.schema.ts";

export const getAll = async ({ search, page, limit }: EventQuery) => {
  const where: Prisma.EventWhereInput = search
    ? { title: { contains: search } }
    : {};
  const skip = (page - 1) * limit;
  const total = await prisma.event.count({ where });
  const events =
    skip >= total
      ? []
      : await prisma.event.findMany({
          where,
          orderBy: [{ startsAt: "asc" }, { id: "asc" }],
          skip,
          take: limit,
        });

  return { events, total };
};

export const getById = async (id: number) => {
  return prisma.event.findUnique({
    where: {
      id: id,
    },
  });
};

export const create = (data: Prisma.EventCreateInput) => {
  return prisma.event.create({ data });
};

export const update = (id: number, data: Prisma.EventUpdateInput) => {
  return prisma.event.update({
    data,
    where: {
      id: id,
    },
  });
};

export const remove = (id: number) => {
  return prisma.event.delete({
    where: {
      id,
    },
  });
};
