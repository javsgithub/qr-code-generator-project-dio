import chalk from "chalk"

const flagPromptSchema = [
    {
        name: "number",
        description: chalk.yellow.bold("Digite o número do seu cartão de crédito"),
        pattern: /^[0-9]+$/,
        message: chalk.red("Digite apenas números!"),
        required: true
    }
]

export default flagPromptSchema