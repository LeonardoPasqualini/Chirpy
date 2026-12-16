import { Request, Response } from "express";
import { config } from "../config.js";

export function handlerMetrics(req: Request, res: Response) {
  res.send(`Hits: ${config.fileserverHits}`);
}

export function handlerReset(req: Request, res: Response) {
  config.fileserverHits = 0;
  res.send("Metrics reset.");
}