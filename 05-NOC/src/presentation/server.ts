import { CronJob } from "cron";
import { CronService } from "./cron/cron-service.js";
import { CheckService } from "../domain/use-cases/checks/check-service.js";
import { LogRepositoryImpl } from "../infrastructure/repositories/log.repository.impl.js";
import { FileSystemDatasource } from "../infrastructure/datasources/file-system.datasource.js";

const fileSystemLogRepository = new LogRepositoryImpl(
    new FileSystemDatasource(),
);

export class ServerApp {
    public static start() {
        console.log("Server is starting...");
        CronService.createJob("*/5 * * * * *", () => {
            const url = "https://localhost:3000";
            new CheckService(
                fileSystemLogRepository,
                () => console.log(`${url} is ok`),
                (error) => console.log(error),
            ).execute(url);
        });
    }
}
