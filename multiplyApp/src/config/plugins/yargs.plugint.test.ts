const runCommand = async (args: string[]) => {
    process.argv = ["node", "test", ...args];

    const { yarg } = await import("./yargs.plugin.js");

    return yarg;
};

describe("Test yargs plugin", () => {
    test("should return default values", async () => {
        const argv = await runCommand(["-b", "5"]);
        expect(argv).toEqual(
            expect.objectContaining({
                b: 5,
                l: 10,
                s: false,
                n: "multiplication-table",
                d: "./outputs",
            }),
        );
    });
});
