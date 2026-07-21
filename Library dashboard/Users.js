let users = [];

const form = document.getElementById("userForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const user = {
        id: users.length + 1,
        name: document.getElementById("userName").value,
        phone: document.getElementById("userPhone").value,
        email: document.getElementById("userEmail").value,
        address: document.getElementById("userAddress").value
    };

    users.push(user);

    displayUsers();

    form.reset();
});

function displayUsers() {

    const table = document.getElementById("userTable");

    table.innerHTML = "";

    users.forEach((user, index) => {

        table.innerHTML += `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.phone}</td>
            <td>${user.email}</td>
            <td>${user.address}</td>

            <td>
                <button class="edit-btn" onclick="editUser(${index})">
                    Edit
                </button>
            </td>

            <td>
                <button class="delete-btn" onclick="deleteUser(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;

    });

}

function editUser(index){

    let newName = prompt("Enter New Name", users[index].name);

    if(newName){
        users[index].name = newName;
        displayUsers();
    }

}

function deleteUser(index){

    if(confirm("Are you sure you want to delete this user?")){

        users.splice(index,1);

        users.forEach((user,i)=>{
            user.id = i + 1;
        });

        displayUsers();
    }

}