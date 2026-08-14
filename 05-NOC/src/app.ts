import { envs } from "./config/plugins/envs.plugin.js";
import { ServerApp } from "./presentation/server.js";
import "dotenv/config";

const name: string = "Gonzalo";

console.log("Hello World");


(async() => {
    main();
})();

function main() {
    ServerApp.start();
    console.log(envs)
}