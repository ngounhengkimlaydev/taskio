import moment from "moment"
function dateNewFormat(value, format = 'MMMM D, YYYY', nullValue = '') {
	if (value != '' && value != null && value != '0000-00-00 00:00:00') {
		return moment(value).format(format)
	} else return nullValue
}

export default dateNewFormat