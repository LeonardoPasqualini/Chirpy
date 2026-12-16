import { Request, Response, NextFunction } from "express";

type MiddlewareLogResponse = (req: Request, res: Response, next: NextFunction) => void;

export const middlewareLogResponses: MiddlewareLogResponse = (req, res, next) => {
  res.on("finish", () => {
    const statusCode = res.statusCode;
    if(statusCode < 200 || statusCode > 299) {
      console.log(`[NON-OK] ${req.method} ${req.url} - Status: ${statusCode}`)
    }
  });
  next();
}