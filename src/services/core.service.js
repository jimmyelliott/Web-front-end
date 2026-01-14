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

const login = (email, password) => {
    return fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    })
    .then(async response => {
        if (response.status !== 200) {
            const err = await response.json();
            throw err.error_message || "Login failed";
        }

        const body = await response.json();

        return {
            user_id: body.user_id,
            token: body.session_token
        };
    });
};

const logout = () => {
    return fetch("http://localhost:3333/logout", {
        method: "POST",
        headers: {
            "X-Authorization": localStorage.getItem("token")
        }
    });
};


const getUserProfile = (user_id) => {
    return fetch(`http://localhost:3333/users/${user_id}`)
        .then(res => {
            if (res.status !== 200) {
                throw "Failed to load user profile";
            }
            return res.json();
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

const bidOnItem = (item_id, amount) => {
    const token = localStorage.getItem("session_token");

    if (!token) {
        return Promise.reject("You must be logged in to bid");
    }

    return fetch(`${API_URL}/item/${item_id}/bid`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Authorization": token
        },
        body: JSON.stringify({
            amount: amount
        })
    })
    .then(async response => {
        if (response.status === 201) {
            return response.json();
        }

        const err = await response.json();
        throw err.error_message || "Bid failed";
    });
};


export const coreService  = {
    createAccount,
    login,
    logout,
    getUserProfile,
    searchItems,
    SingleItem,
    bidOnItem,
}