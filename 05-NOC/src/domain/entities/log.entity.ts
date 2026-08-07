export enum LogSeverityLevel {
    low = "low",
    medium = "medium",
    high = "high",
}

export class LogEntity {
    public level: "low" | "medium" | "high";
    public message: string;
    public createdAt: Date;

    constructor(message: string, level: LogSeverityLevel) {
        this.message = message;
        this.level = level;
        this.createdAt = new Date();
    }
}
