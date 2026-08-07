import { CronJob } from "cron";
import { CronService } from "./cron/cron-service.js";
import { CheckService } from "../domain/use-cases/checks/check-service.js";

export class ServerApp {
    public static start() {
        console.log("Server is starting...");
        CronService.createJob("*/5 * * * * *", () => {
            const url = "https://www.google.com";
            new CheckService(
                () => console.log(`${url} is ok`),
                (error) => console.log(error),
            ).execute("https://www.google.com");
        });
    }
}
