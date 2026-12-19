import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// The handler is created per request: in GitHub mode it throws when the Keystatic variables are
// missing, and doing that at import time would break the build.
export const GET = (request: Request) => makeRouteHandler({ config }).GET(request);
export const POST = (request: Request) => makeRouteHandler({ config }).POST(request);
