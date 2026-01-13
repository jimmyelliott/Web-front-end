const API_URL = "http://localhost:3333";

const createAccount = (first_name, last_name, email, password) => {
    return fetch(`${API_URL}/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            first_name,
            last_name,
            email,
            password
        })
    })
    .then(async response => {
        if (response.status === 201) {
            return response.json();
        }

        const err = await response.json();
        throw err.error_message || "Account creation failed";
    });
};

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
    return fetch(`${API_URL}/item/${item_id}`)
        .then(response => {
            if (response.status === 200) {
                return response.json();
            }
            throw "Invalid item";
        });
};


export const coreService  = {
    createAccount,
    searchItems,
    SingleItem,
}