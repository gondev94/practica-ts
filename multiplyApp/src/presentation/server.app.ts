import { CreateTable } from "../domain/use-cases/create-table.use-case.js";
import { saveFile } from "../domain/use-cases/save-file.use-case.js";

export interface RunOptions {
    base: number;
    limit: number;
    showTable: boolean;
    destination: string;
    fileName: string;
}

export class ServerApp {
    static run({ base, limit, showTable, fileName, destination }: RunOptions) {
        console.log("Server is running");

        const table = new CreateTable().execute({ base, limit });
        const wasCreated = new saveFile().execute({
            fileContent: table,
            fileDestination: destination,
            fileName: fileName,
        });
        if (showTable) console.log(table);

        wasCreated
            ? console.log("file created")
            : console.log("file not created");
    }
}
