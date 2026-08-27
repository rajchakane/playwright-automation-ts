import winston from "winston";
import path from "path";
import moment from "moment-timezone";
import { error } from "console";

const currDir = __dirname;
const srcDir = path.resolve(currDir, '..');

const loggingDir = path.resolve(srcDir, "logging");
const customFormat = winston.format.printf(({level,message,timestamp}) => 
    { return `${timestamp} [${level}]: ${message}`;

});


const timeZone = "Asia/Kolkata";

const logger = winston.createLogger({
    format: winston.format.combine(
        winston.format.timestamp({ format: () => moment().tz(timeZone).format()}),
        customFormat
    ),
    transports: [
        new winston.transports.Console({level:"debug"}),
        new winston.transports.File({
            filename:path.join(loggingDir,'test_run.log'),
            maxFiles:5,
            maxsize:10*1024,
            level:"info"
        }),
        new winston.transports.File({
            filename:path.join(loggingDir,'test_error.log'),
            maxFiles:5,
            maxsize:10*1024,
            level:"error"
        }),
    ],
});

export default logger;