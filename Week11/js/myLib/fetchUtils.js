//fetch API
async function getItems(url){
    try{
        const res = await fetch(url)
        const items = await res.json() //json() - convert json() to JavaScript Object
    }
    catch(e){
        throw new Error(`There is a problem: ${res.status}`)
    }
}
export {getItems}