import { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { carSchema, carUpdateSchema } from "../validators/admin.validator";

export const listCars = async (_req: Request, res: Response) => {
  try {
    const cars = await prisma.car.findMany({
      orderBy: { createdAt: "desc" },
    });
    return res.status(200).json({ success: true, data: cars });
  } catch (error) {
    console.error("List cars error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to load cars" });
  }
};

export const createCar = async (req: Request, res: Response) => {
  const parsed = carSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid car data",
    });
  }

  try {
    const car = await prisma.car.create({ data: parsed.data });
    return res.status(201).json({ success: true, data: car });
  } catch (error) {
    console.error("Create car error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to create car" });
  }
};

export const updateCar = async (req: Request, res: Response) => {
  const id = String(req.params.id || "");
  const parsed = carUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid car data",
    });
  }

  try {
    const existing = await prisma.car.findUnique({ where: { id } });
    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: "Car not found" });
    }

    const car = await prisma.car.update({
      where: { id },
      data: parsed.data,
    });
    return res.status(200).json({ success: true, data: car });
  } catch (error) {
    console.error("Update car error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to update car" });
  }
};

export const deleteCar = async (req: Request, res: Response) => {
  const id = String(req.params.id || "");
  try {
    const existing = await prisma.car.findUnique({ where: { id } });
    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: "Car not found" });
    }

    await prisma.car.delete({ where: { id } });
    return res.status(200).json({ success: true, message: "Car deleted" });
  } catch (error) {
    console.error("Delete car error:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to delete car" });
  }
};
