import { z } from "zod";

// "Por finalizar" no se guarda: es un confirmado cuya fecha ya pasó
export const eventStatus = z.enum(["quoted", "held", "confirmed", "completed", "cancelled"]);
export type EventStatus = z.infer<typeof eventStatus>;

export const depositStatus = z.enum(["pending", "paid", "not_required"]);
export type DepositStatus = z.infer<typeof depositStatus>;

export const attendanceStatus = z.enum(["pending", "confirmed", "declined"]);
export type AttendanceStatus = z.infer<typeof attendanceStatus>;

export const role = z.enum(["admin", "musician"]);
export type Role = z.infer<typeof role>;
