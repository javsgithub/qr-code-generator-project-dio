import prompt from "prompt"

import mainPromptProvider from "./services/opening-prompt/main-prompt-provider.js";
import createQRCode from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";
import calculateBMI from "./services/BMI/create.js";
import validateFlag from "./services/card-flag/create.js";

async function main() {
    prompt.get(await mainPromptProvider(), async (err, choice) => {
        if (err) {
            console.error("Error in prompt:", err);
            return;
        }

        if (choice.select == 1) await createQRCode();
        if (choice.select == 2) await createPassword();
        if (choice.select == 3) await calculateBMI();
        if (choice.select == 4) await validateFlag();
    });

    prompt.start()
}

main()

