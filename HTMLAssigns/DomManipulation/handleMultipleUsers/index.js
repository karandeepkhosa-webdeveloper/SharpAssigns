    document.addEventListener("DOMContentLoaded", initialize);

    // Don't remove anything just complete the functions

    // When the page get load display all users
    function initialize(){
        const userList = JSON.parse(localStorage.getItem('usersList')) || [];
        for (let i = 0; i < userList.length; i++){
            display(userList[i]);
        }
    }

    // add new users in usersList array
function handleSubmit(event) { 
    event.preventDefault();
        let username = event.target.username.value;
        let phone = event.target.phone.value;
        let email = event.target.email.value;
        let id = Date.now();

        let editId = sessionStorage.getItem('editId') || 0;
        if (editId) {
            editData({ username, phone, email, editId });
        }
        else {
            addData({ username, phone, email, id });
            display({ username, phone, email, id });
        }
    }

    // use this function to display user on screen
    function display({ username, email, phone, id}) {
        let ul = document.querySelector('ul');
        let li = document.createElement('li');
        li.innerHTML = `${username} ${email} ${phone}`;
        li.id = id;
        let deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        let editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        ul.appendChild(li);

        deleteBtn.addEventListener('click', function (event) {
            deleteData(id, li);
        })
        editBtn.addEventListener('click', function (event) {
            let form = document.querySelector('form');
            form.username.value = username;
            form.email.value = email;
            form.phone.value = phone;
            sessionStorage.setItem('editId', id);
        })
    }

    // use this function to add user details into local storage
    function addData(obj) {
        let userList = JSON.parse(localStorage.getItem('usersList')) || [];
        userList.push(obj);
        localStorage.setItem('usersList', JSON.stringify(userList));

    }


    // use this function to delete the user details from local store and DOM (screen)
    function deleteData(id, li) {
        li.remove();
        let userList = JSON.parse(localStorage.getItem('usersList')) || [];
        userList = userList.filter(e => {
            if (e.id != id) {
                return e;
            }
        })
        localStorage.setItem('usersList', JSON.stringify(userList));


    }

    // use this function to update user details from local storage
    function editData(obj) {

        let userList = JSON.parse(localStorage.getItem('usersList')) || [];
        userList = userList.filter(e => {
            if (e.id == obj.editId) {
                e.username = obj.username;
                e.email = obj.email;
                e.phone = obj.phone;
            }
                return e;
        })
        localStorage.setItem('usersList', JSON.stringify(userList));

        const listItems = document.querySelectorAll('li');
        for (let i = 0; i < listItems.length; i++){
            if (listItems[i].id == obj.editId) {
                listItems[i].firstChild.textContent = `${obj.username} ${obj.email} ${obj.phone}`;
            }
        }
        sessionStorage.removeItem('editId');

    }