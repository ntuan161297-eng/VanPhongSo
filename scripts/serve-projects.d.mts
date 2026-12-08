import type { IncomingMessage, ServerResponse } from 'node:http';

export function serveProjects(request: IncomingMessage, response: ServerResponse): boolean;
