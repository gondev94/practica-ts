import nodemailer from "nodemailer";
import { envs } from "../../config/plugins/envs.plugin.js";
import {
    LogEntity,
    LogSeverityLevel,
} from "../../domain/entities/log.entity.js";

export interface SendEmailOptions {
    to: string | string[];
    subject: string;
    htmlBody: string;
    attachments?: Attachment[];
}

export interface Attachment {
    filename: string;
    path: string;
}

//todo attachment
export class EmailService {
    private transporter = nodemailer.createTransport({
        service: envs.MAILER_SERVICE,
        auth: {
            user: envs.MAILER_EMAIL,
            pass: envs.MAILER_SECRET_KEY,
        },
    });

    constructor() {}

    async sendEmail(options: SendEmailOptions): Promise<boolean> {
        const { to, subject, htmlBody, attachments = [] } = options;
        try {
            const sendInformation = await this.transporter.sendMail({
                to: to,
                subject: subject,
                html: htmlBody,
                attachments: attachments,
            });
            //console.log("Message sent: ", sendInformation);

            const log = new LogEntity({
                level: LogSeverityLevel.low,
                message: "Email sent successfully",
                origin: "email.service.ts",
            });

            return true;
        } catch (error) {
            const log = new LogEntity({
                level: LogSeverityLevel.high,
                message: "Email not sent",
                origin: "email.service.ts",
            });
            return false;
        }
    }

    async sendEmailWithFileSystemLogs(to: string | string[]) {
        const subject = "Logs del servidor";
        const htmlBody = `
        <h1> Logs del servidor </h1>
        <p> Aqui está la información de los logs del servidor </p>
        <p> Ver logs adjuntos </p>
        `;
        const attachments: Attachment[] = [
            { filename: "logs-high.log", path: "./logs/logs-high.log" },
            { filename: "logs-medium.log", path: "./logs/logs-medium.log" },
            { filename: "logs-low.log", path: "./logs/logs-low.log" },
        ];
        return this.sendEmail({
            to,
            subject,
            htmlBody,
            attachments,
        });
    }
}
