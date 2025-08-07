/* GET homepage */
const index = (req, res) => {
res.render('index', { title:'Ramesh'});
};
module.exports = {
index
};