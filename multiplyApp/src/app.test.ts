import { ServerApp } from "./presentation/server.app.js";
import { jest } from "@jest/globals";

describe("Test App.ts", () => {
    test("should call Server.run with values", () => {
        const serverRunMock = jest.fn();
        ServerApp.run = serverRunMock;
        process.argv = ["node", "app.ts", "--base", "2", "--limit", "10"];
        await import("./app");
        expect(serverRunMock).toHaveBeenCalledWith({
            base: 2,
            limit: 10,
            showTable: false,
            fileName: "multiplication-table",
            destination: "./outputs",
        });
    });
});
