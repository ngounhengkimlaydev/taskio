// function currencyFormat(value) {
//     let number = +(Math.round(value + 'e+3') + 'e-3')
//     return (parseFloat(number.toFixed(3))).toString().replace(/\d(?=(\d{3})+\.)/g, '$&,')
// }

// function currencyFormat(value) {
// 	let number = +(Math.round(value + 'e+3') + 'e-3')
// 	let result = 0
// 	if (number === +number && number !== (number | 0)) {
// 		// is Float
// 		result = parseFloat(number)
// 			.toString()
// 			.replace(/\d(?=(\d{3})+\.)/g, '$&,')
// 	} else {
// 		// is Int
// 		result = number.toLocaleString()
// 	}
// 	return result
// }

// export default currencyFormat


function currencyFormat(value) {
    let number = +(Math.round(value + 'e+3') + 'e-3');
    let result = '';

    // Check if number is integer
    const isInt = number === (number | 0);

    // Always format with 3 decimal places
    const formatted = number.toFixed(3);

    if (!isInt || number === 0) {
        // Float or zero → add commas before decimal
        result = formatted.replace(/\d(?=(\d{3})+\.)/g, '$&,');
    } else {
        // Integer with no decimals
        result = number.toLocaleString();
    }

    return result;
}
export default currencyFormat