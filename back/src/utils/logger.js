export const prodLogger = {
  error: (msg, ctx) => console.error(JSON.stringify({ level: 'error', ts: new Date(), msg, ...ctx })),
  warn:  (msg, ctx) => console.warn(JSON.stringify({ level: 'warn',  ts: new Date(), msg, ...ctx })),
  info:  (msg, ctx) => console.log(JSON.stringify({ level: 'info',  ts: new Date(), msg, ...ctx }))
};

const devLogger = console;

export const logger = process.env.NODE_ENV === 'production' ? prodLogger : devLogger;

