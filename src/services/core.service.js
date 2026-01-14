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
            "X-Authorization": localStorage.getItem("session_token")
        }
    });
};

export const getUserProfile = (user_id) => {
  return fetch(`http://localhost:3333/users/${user_id}`)
    .then(res => {
      if (!res.ok) {
        throw new Error(`Failed to load user profile: ${res.status}`);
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

const createItem = (name, description, starting_bid, end_date) => {
    const token = localStorage.getItem("session_token");

    if (!token) {
        return Promise.reject("You must be logged in to create an item");
    }

    return fetch(`${API_URL}/item`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Authorization": token
        },
        body: JSON.stringify({
            name,
            description,
            starting_bid,
            end_date
        })
    })
    .then(async response => {
        if (response.status === 201) {
            return response.json();
        }

        const text = await response.text();
        let message;
        try {
            message = JSON.parse(text).error_message;
        } catch {
            message = text || "Item creation failed";
        }
        throw message;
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
        body: JSON.stringify({ amount })
    })
    .then(async response => {
        if (response.status === 201) {
            return response.json();
        }

        // Safely read text if JSON parsing fails
        const text = await response.text();
        let message;
        try {
            message = JSON.parse(text).error_message;
        } catch {
            message = text || "Bid failed";
        }

        throw message;
    });
};

const getItemQuestions = (item_id) => {
    return fetch(`${API_URL}/item/${item_id}/question`)
        .then(async response => {
            if (response.ok) return response.json();

            // Handle text-only errors
            const text = await response.text();
            try {
                return JSON.parse(text);
            } catch {
                throw text || "Failed to load questions";
            }
        });
};

const answerQuestion = (question_id, answer_text) => {
    const token = localStorage.getItem("session_token");

    if (!token) {
        return Promise.reject("You must be logged in to answer questions");
    }

    return fetch(`${API_URL}/question/${question_id}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Authorization": token
        },
        body: JSON.stringify({ answer_text })
    })
    .then(async response => {
        if (response.ok) {
            return response.json();
        }

        const text = await response.text();
        let message;
        try {
            message = JSON.parse(text).error_message;
        } catch {
            message = text || "Answer failed";
        }

        throw message;
    });
};

const askQuestion = (item_id, question_text) => {
  const token = localStorage.getItem("session_token");

  if (!token) {
    return Promise.reject("You must be logged in to ask a question");
  }

  return fetch(`${API_URL}/item/${item_id}/question`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Authorization": token
    },
    body: JSON.stringify({ question_text })
  })
  .then(async response => {
    if (response.ok) return response.json();

    const text = await response.text();
    let message;
    try {
      message = JSON.parse(text).error_message;
    } catch {
      message = text || "Submit question failed";
    }
    throw message;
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
    createItem,
    getItemQuestions,
    answerQuestion,
    askQuestion,
}