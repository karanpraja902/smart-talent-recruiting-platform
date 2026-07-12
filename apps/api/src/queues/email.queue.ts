import { Queue } from "bullmq";
import { env } from "../config/env";

export const EMAIL_QUEUE_NAME = "email";

export const emailQueue = new Queue(EMAIL_QUEUE_NAME, {
  connection: {
    host: env.redisHost,
    port: env.redisPort,
  },
});
