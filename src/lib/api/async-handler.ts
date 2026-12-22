import { NextRequest } from "next/server";
import { errorHandler } from "./error-handler";

type Handler<C> = (req: NextRequest, ctx: C) => Response | Promise<Response>;

export function asyncHandler<C = unknown>(handler: Handler<C>) {
  return async (req: NextRequest, ctx: C): Promise<Response> => {
    try {
      return await handler(req, ctx);
    } catch (error) {
      return errorHandler(error);
    }
  };
}