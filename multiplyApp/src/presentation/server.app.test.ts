import {
    CreateTable,
    type CreateTableOptions,
} from "../domain/use-cases/create-table.use-case.js";
import { ServerApp } from "./server.app.js";
import { jest } from "@jest/globals";
import {
    saveFile,
    type Options as SaveFileOptions,
} from "../domain/use-cases/save-file.use-case.js";


describe("ServerApp", () => {
    const options = {
        base: 2,
        limit: 10,
        showTable: true,
        destination: "test-destination",
        fileName: "test-filename",
    };
    test("should create server app instance", () => {
        const serverApp = new ServerApp();
        expect(serverApp).toBeInstanceOf(ServerApp);
        expect(typeof ServerApp.run).toBe("function");
    });

    test("should run ServerApp with options", () => {
        //     const logSpy = jest.spyOn(console, "log");
        //     const createTableSpy = jest.spyOn(CreateTable.prototype, "execute");
        //     const saveFileSpy = jest.spyOn(saveFile.prototype, 'execute')
        //     ServerApp.run(options);
        //     expect(logSpy).toHaveBeenCalledTimes(4);
        //     expect(logSpy).toHaveBeenCalledWith("Server is running");
        //     expect(logSpy).toHaveBeenCalledWith("file created");
        //     expect(createTableSpy).toHaveBeenCalledTimes(1);
        //     expect(createTableSpy).toHaveBeenCalledWith({
        //         base: options.base,
        //         limit: options.limit,
        //     });
    });

    test('should run with custom values mocked', () => {
        
        const logMock = jest.fn();
        const logErrorMock = jest.fn();
        const createMock = jest.fn();
        const saveFileMock = jest.fn();
        console.log = logMock;
        console.error = logErrorMock;

        CreateTable.prototype.execute = createMock;
        saveFile.prototype.execute = saveFileMock;

        ServerApp.run(options);

        expect(logMock).toHaveBeenCalledWith('Server is running');
        expect(createMock).toHaveBeenCalledWith({ "base": options.base, "limit": options.limit });
        expect(saveFileMock).toHaveBeenCalledWith({
            fileContent: options.destination,
            fileDestination: options.destination,
            fileName: options.fileName,
            
        })
        expect(logMock).toHaveBeenCalledWith('file created');
        expect(logErrorMock).not.toHaveBeenCalled('file not created');
    });
});