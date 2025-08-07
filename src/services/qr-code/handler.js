import qr from "qrcode-terminal"
import chalk from "chalk"

async function handler (err, result) {
        if (err) {
            console.log(chalk.red("Erro ao criar QR Code: "), err);
            return;
        }

        const isSmall = result.type == 2;
        
        qr.generate(result.link, {small: isSmall}, (qrcode) => {
            console.log(chalk.green.bold("Seu QR Code foi gerado com sucesso:\n"));
            console.log(qrcode);
        });
}

export default handler