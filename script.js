const API = "http://localhost:8080/api/users";

let isEdit = false;

// Load all users
function loadUsers() {
    fetch(API)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("userTable");
            table.innerHTML = "";

            data.forEach(user => {
                table.innerHTML += `
                    <tr>
                        <td>${user.id}</td>
                        <td>${user.name}</td>
                        <td>${user.email}</td>
                        <td>
                            <button class="edit-btn"
                                onclick="editUser(${user.id}, '${user.name}', '${user.email}')">
                                Edit
                            </button>
                            <button class="delete-btn"
                                onclick="deleteUser(${user.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });
        });
}

// Add or Update user
function saveUser() {
    const id = document.getElementById("userId").value;
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const error = document.getElementById("error");

    error.textContent = "";

    if (!name || !email) {
        error.textContent = "All fields are required";
        return;
    }

    if (isEdit) {
        // UPDATE
        fetch(`${API}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email })
        })
        .then(() => {
            resetForm();
            loadUsers();
        });
    } else {
        // CREATE
        fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email })
        })
        .then(res => {
            if (!res.ok) {
                return res.text().then(msg => { throw new Error(msg); });
            }
        })
        .then(() => {
            resetForm();
            loadUsers();
        })
        .catch(err => {
            error.textContent = err.message;
        });
    }
}

// Edit user
function editUser(id, name, email) {
    document.getElementById("userId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;

    isEdit = true;
}

// Delete user
function deleteUser(id) {
    fetch(`${API}/${id}`, {
        method: "DELETE"
    })
    .then(() => loadUsers());
}

// Search user by ID
function searchUser() {
    const id = document.getElementById("searchId").value;
    const error = document.getElementById("error");

    error.textContent = "";

    if (!id) {
        error.textContent = "Enter ID to search";
        return;
    }

    fetch(`${API}/${id}`)
        .then(res => {
            if (!res.ok) {
                throw new Error("User not found");
            }
            return res.json();
        })
        .then(user => {
            const table = document.getElementById("userTable");

            table.innerHTML = `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>
                        <button class="edit-btn"
                            onclick="editUser(${user.id}, '${user.name}', '${user.email}')">
                            Edit
                        </button>
                        <button class="delete-btn"
                            onclick="deleteUser(${user.id})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        })
        .catch(err => {
            error.textContent = err.message;
        });
}

// Reset form
function resetForm() {
    document.getElementById("userId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    isEdit = false;
}

// Load on page start
window.onload = loadUsers;