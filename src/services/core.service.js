const API_URL = "http://localhost:3333";

const searchItems = () => {
    return fetch(`${API_URL}/search`)
    .then((response) => {
        if(response.status === 200){
            return response.json()
        }else{
            throw 'Something went wrong'
        }
    })
    .then((resJson) => {
        return resJson
    })
    .catch((err) => {
        console.log("Err", err)
        return Promise.reject(err)
    })
}

const SingleItem = (item_id) => {
    return fetch(`http://localhost:3333/item/${item_id}`)
        .then(res => {
            if (res.status === 200) return res.json()
            throw "Invalid item"
        })
}


export const coreService  = {
    searchItems,
    SingleItem,
}