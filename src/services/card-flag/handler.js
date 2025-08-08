import chalk from "chalk";

async function handler (err, result) {
    if (err) console.log (chalk.red("Erro ao validar bandeira do cartão!"))
    
    const cardNumber = result.number;

    const flags = [
        {
            name: 'mastercard',
            regex: /^(5[1-5][0-9]{14}|2(2[2-9][0-9]{12}|2[3-9][0-9]{13}|[3-6][0-9]{14}|7[01][0-9]{13}|720[0-9]{12}))$/
        },
        {
            name: 'visa',
            regex: /^4[0-9]{12}(?:[0-9]{3})?$/
        },
        {
            name: 'american express',
            regex: /^3[47][0-9]{13}$/
        },
        {
            name: 'diners club',
            regex: /^3(?:0[0-5]|[68][0-9])[0-9]{11}$/
        },
        {
            name: 'discover',
            regex: /^6(?:011|5[0-9]{2})[0-9]{12}$/
        },
        {
            name: 'enroute',
            regex: /^(2014|2149)[0-9]{11}$/
        },
        {
            name: 'jcb',
            regex: /^(?:2131|1800|35\d{3})\d{11}$/
        },
        {
            name: 'voyager',
            regex: /^8699[0-9]{11}$/
        },
        {
            name: 'hipercard',
            regex: /^(606282\d{10}(\d{3})?)|(3841\d{15})$/
        },
        {
            name: 'aura',
            regex: /^50[0-9]{14,17}$/
        }
    ];

    for (const flag of flags) {
        if (flag.regex.test(cardNumber)) {
            return console.log(chalk.green("Bandeira do Cartão: ", flag.name.toUpperCase()));
        }
    }
    return console.log('unknown');
}

export default handler