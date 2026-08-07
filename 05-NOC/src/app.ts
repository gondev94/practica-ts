import { ServerApp } from "./presentation/server.js";

const name: string = "Gonzalo";

console.log("Hello World");


(async() => {
    main();
})();

function main() {
    ServerApp.start();
}