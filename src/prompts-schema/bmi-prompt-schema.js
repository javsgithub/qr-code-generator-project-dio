import chalk from "chalk";

const BMIPromptSchema = [
    {
        name: "weight",
        description: chalk.yellow.bold("Digite seu peso (em kg)"),
        pattern: /^[0-9\.]+$/,
        message: "Digite apenas números ou um ponto decimal.",
        required: true,
    },
    {
        name: "height",
        description: chalk.yellow.bold("Digite sua altura (em centímetros)"),
        pattern: /^[0-9]{1,3}$/,
        message: "Digite apenas números (máximo 3 dígitos).",
        required: true,
    }
]

export default BMIPromptSchema;