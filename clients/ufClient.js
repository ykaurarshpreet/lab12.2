const axios = require('axios')


const ufClient = axios.create({
    baseURL: ('https://uselessfacts.jsph.pl/')

});




module.exports = ufClient