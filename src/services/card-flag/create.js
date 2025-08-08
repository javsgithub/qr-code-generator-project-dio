import prompt from "prompt"

import flagPromptSchema from "../../prompts-schema/flag-prompt-schema.js"
import handler from "./handler.js"

async function validateFlag() {
    prompt.get(flagPromptSchema, await handler);
    prompt.start();
}

export default validateFlag