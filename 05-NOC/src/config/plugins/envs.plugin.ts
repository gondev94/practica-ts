import "dotenv/config";
import env from "env-var";


export const envs = {
    PORT: env.get("PORT").required().asPortNumber(),
    EMAIL: env.get("EMAIL").required().asEmailString(),
    PROD: env.get("PROD").required().asBool(),
};
