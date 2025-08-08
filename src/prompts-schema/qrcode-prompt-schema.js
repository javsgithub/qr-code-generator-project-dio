import chalk from "chalk";

const QRCodePromptSchema = [
        {
            name: "link",
            description: chalk.yellow.bold("Digite o link para gerar o QR Code"),
        },
        {
            name: "type",
            description: chalk.yellow.bold("Escolha o tamanho do QR Code (1 - GRANDE OU 2 - PEQUENO)"),
            pattern: /^[1-2]+$/,
            message: chalk.red.italic("Escolha apenas entre a opção 1 e 2"),
            requirede: true,
        },
    ]

export default QRCodePromptSchema