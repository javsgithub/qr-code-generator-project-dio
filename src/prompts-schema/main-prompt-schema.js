import chalk from "chalk";

const mainPromptSchema = [
    {
        name: "select",
        description: chalk.yellow.bold("Escolha a ferramenta (1 - QR-CODE / 2 - PASSWORD / 3 - BMI)"),
        pattern: /^[1-2-3]+$/,
        message: chalk.red.italic("Escolha apenas entre 1, 2 e 3"),
        required: true
    },
]

export default mainPromptSchema;
