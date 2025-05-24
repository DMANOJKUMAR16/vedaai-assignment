import { Queue } from 'bullmq';

// BullMQ with Upstash Redis via standard Redis connection
// Note: Upstash REST API doesn't work with BullMQ directly; use IORedis with Upstash TLS
const connection = {
  host: process.env.UPSTASH_REDIS_HOST || 'vocal-dogfish-101497.upstash.io',
  port: parseInt(process.env.UPSTASH_REDIS_PORT || '6379'),
  password: process.env.UPSTASH_REDIS_PASSWORD || process.env.UPSTASH_REDIS_REST_TOKEN,
  tls: {},
  maxRetriesPerRequest: null,
};

export const questionQueue = new Queue('question-generation', {
  connection,
  defaultJobOptions: {
    removeOnComplete: 50,
    removeOnFail: 100,
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000,
    },
  },
});

export const queueConnection = connection;

export const JOB_TYPES = {
  GENERATE_QUESTIONS: 'generate-questions',
} as const;
