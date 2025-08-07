import chalk from "chalk";

async function handler (err, result) {
        if (err) console.log("Error in prompt:", err);

        const weight = parseFloat(result.weight);
        const height = parseInt(result.height) / 100; // Convert height from cm to meters
        const bmi = weight / (height * height);

        if (bmi < 18.5) return console.log(chalk.green(`Seu IMC é: ${bmi.toFixed(2)}\nClassificação: Abaixo do peso`));
        if (bmi < 25) return console.log(chalk.green(`Seu IMC é: ${bmi.toFixed(2)}\nClassificação: Peso normal`));
        if (bmi < 30) return console.log(chalk.green(`Seu IMC é: ${bmi.toFixed(2)}\nClassificação: Sobrepeso`));
        if (bmi < 35) return console.log(chalk.green(`Seu IMC é: ${bmi.toFixed(2)}\nClassificação: Obesidade grau I`));
        if (bmi < 40) return console.log(chalk.green(`Seu IMC é: ${bmi.toFixed(2)}\nClassificação: Obesidade grau II`));
        return console.log(chalk.green(`Seu IMC é: ${bmi.toFixed(2)}\nClassificação: Obesidade grau III`));        
}

export default handler

