import chalk from "chalk";

const mainPromptSchema = [
    {
        name: "select",
        description: chalk.yellow.bold("Escolha a ferramenta (1 - QR-CODE / 2 - PASSWORD / 3 - BMI / 4 - FLAG VALIDATION)"),
        pattern: /^[1-4]+$/,
        message: chalk.red.italic("Escolha apenas as opções de 1 a 4!"),
        required: true
    },
]

export default mainPromptSchema;
