import { CronJob } from "cron";
import { CronService } from "./cron/cron-service.js";
import { CheckService } from "../domain/use-cases/checks/check-service.js";
import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository.impl.js";
import { FileSystemDatasource } from "../infrastructure/datasources/file-system.datasource.js";
import { EmailService } from "./email/email.service.js";
import { sendEmailLogs } from "../domain/use-cases/email/send-email-logs.js";

const fileSystemLogRepository = new LogRepositoryImpl(
    new FileSystemDatasource(),
);

export class ServerApp {
    public static start() {
        console.log("Server is starting...");

        //send email

        const emailService = new EmailService();

        new sendEmailLogs(
            emailService,
            fileSystemLogRepository,
        ).execute(['gonnzaperalta94@gmail.com', 'gonnzaperalta94@gmail.com'])

        // const emailService = new EmailService();
        // emailService.sendEmailWithFileSystemLogs([
        //     "gonnzaperalta94@gmail.com",
        //     "gonnzaperalta94@gmail.com",
        // ]);

        // CronService.createJob("*/5 * * * * *", () => {
        //     const url = "https://google.com";
        //     new CheckService(
        //         fileSystemLogRepository,
        //         () => console.log(`${url} is ok`),
        //         (error) => console.log(error),
        //     ).execute(url);
        // });
    }
}
