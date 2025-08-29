const person={
    title:'a',
    releaseyear:2018,
    rating:4.5,
    director:'b'
};
function showProperties(person)
{
    console.log('title'+person[title]+'director'+person[director]);
}
showProperties(person);