import { schema } from "./schemas.js";

export function getData() {
    return schema.parse({});
}
