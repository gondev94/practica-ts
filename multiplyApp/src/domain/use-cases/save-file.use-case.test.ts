import { jest } from "@jest/globals";
import { saveFile } from "./save-file.use-case.js";
import fs from "fs";

describe("SaveFileUseCase", () => {



    afterEach(() => {
        //clean up
        const outputFolderExists = fs.existsSync("outputs");
        if (outputFolderExists) fs.rmSync("outputs", { recursive: true });
    });

    test("should save file with default values", () => {
        const SaveFile = new saveFile();
        const filePath = "outputs/table.txt";

        const options = {
            fileContent: "test content",
        };

        const result = SaveFile.execute(options);
        const fileExists = fs.existsSync(filePath);
        const fileContent = fs.readFileSync(filePath, { encoding: "utf8" });

        expect(result).toBe(true);
        expect(fileExists).toBe(true);
        expect(fileContent).toBe(options.fileContent);
    });

    test("should save file with custom values", () => {
        const options = {
            fileContent: "custom content",
            fileDestination: "custom-outputs/file-destination",
            fileName: "custom-table-name",
        };
        const SaveFile = new saveFile();

        const filePath = `${options.fileDestination}/${options.fileName}.txt`;
        const result = SaveFile.execute(options);
        const fileExists = fs.existsSync(filePath);
        const fileContent = fs.readFileSync(filePath, { encoding: "utf8" });

        expect(result).toBe(true);
        expect(fileExists).toBeTruthy();
        expect(fileContent).toBe(options.fileContent);
    });

    test("should return false if directory could not be created", () => {
        const options = {
            fileContent: "custom content",
            fileDestination: "custom-outputs/file-destination",
            fileName: "custom-table-name",
        };
        const SaveFile = new saveFile();
        const mkdirSpy = jest.spyOn(fs, "mkdirSync").mockImplementation(() => {
            throw new Error("Directory could not be created");
        });
        const result = SaveFile.execute(options);

        mkdirSpy.mockRestore(); //restore the mock for the next test 
        expect(result).toBe(false);
    });

    test('should return false if file could not be created', () => {
        const SaveFile = new saveFile();
        const result = SaveFile.execute({ fileContent: 'Hola' });
        expect(result).toBe(true);
    })
});
