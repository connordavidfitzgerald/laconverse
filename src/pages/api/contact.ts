import type { APIRoute } from "astro";

import { handleSubmission } from "../../lib/submissions";

export const prerender = false;

/* Applications, program and event sign-ups, newsletter and contact messages. */
export const POST: APIRoute = ({ request }) =>
  handleSubmission(request, ["application", "program", "event", "contact", "newsletter"]);
