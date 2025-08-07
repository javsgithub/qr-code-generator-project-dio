import prompt from "prompt";

import BMIPromptSchema from "../../prompts-schema/bmi-prompt-schema.js";
import handler from "./handler.js";

async function calculateBMI() {
    prompt.get(BMIPromptSchema, await handler)
    prompt.start()
}

export default calculateBMI;