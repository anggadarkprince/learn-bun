import winston from 'winston';

const logger = winston.createLogger({
    format: winston.format.json(),
    level: 'debug',
    transports: [
        new winston.transports.Console(),
    ]
});

logger.info('Application is running...');
logger.warn('Port is used, try again.');
logger.error('Cannot connect to database');
