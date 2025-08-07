import prompt from "prompt"

import QRCodePrompt from "../../prompts-schema/qrcode-prompt-schema.js"
import handler from "./handler.js"

async function createQRCode (){
    prompt.get(QRCodePrompt, handler)
    prompt.start()
}

export default createQRCode