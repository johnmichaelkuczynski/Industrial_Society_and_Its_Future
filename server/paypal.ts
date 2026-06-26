// PayPal integration stubbed — @paypal/paypal-server-sdk package removed.
// Re-implement when PayPal credentials are configured and package is restored.
import { Request, Response } from "express";

export const ordersController = null;

export async function getClientToken(): Promise<string> {
  throw new Error("PayPal not configured - payment functionality disabled");
}

export async function createPaypalOrder(req: Request, res: Response) {
  return res.status(503).json({ error: "PayPal payment system not configured" });
}

export async function capturePaypalOrder(req: Request, res: Response) {
  return res.status(503).json({ error: "PayPal payment system not configured" });
}

export async function verifyPaypalTransaction(orderID: string): Promise<boolean> {
  console.warn("PayPal not configured - cannot verify transaction", orderID);
  return false;
}

export async function loadPaypalDefault(req: Request, res: Response) {
  return res.status(503).json({ error: "PayPal payment system not configured" });
}
