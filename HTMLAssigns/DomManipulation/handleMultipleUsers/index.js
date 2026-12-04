document.addEventListener("DOMContentLoaded", initialize);


// Don't remove anything just complete the functions



// When the page get load display all users
function initialize() {
    const user = JSON.parse(localStorage.getItem('usersList')) || [];
    for (let i = 0; i < user.length; i++) {   
        display(user[i]);
    }
 }

// add new users in usersList array
function handleFormSubmit(event) {  
    event.preventDefault();
    let username = event.target.username.value;
    let phone = event.target.phone.value;
    let email = event.target.email.value;
    let id = Date.now();
    let obj = { username, email, phone, id };
    let user = JSON.parse(localStorage.getItem('usersList')) || [];

    user.push(obj);

    localStorage.setItem('usersList', JSON.stringify(user));
    display(obj);
    

}


 // use this function to display user on screen
function display(obj) {
    let ul = document.querySelector('ul');
    let li = document.createElement('li');

    li.innerHTML = `${obj.username}, ${obj.email}, ${obj.phone}`;
    ul.append(li);
    let btn = document.createElement('button');
    btn.textContent = 'Delete';
    li.appendChild(btn);

    btn.addEventListener('click', function (e) { deleteData(obj.id, li) })
    
}


 // use this function to delete the user details from local store and DOM (screen)
 function deleteData(id, element) {
     let user = JSON.parse(localStorage.getItem('usersList'));
    let newUserData = [];
     for (let i = 0; i < user.length; i++){
        if (user[i].id != id) {
            newUserData.push(user[i]);
        }     
     }
     localStorage.setItem('usersList', JSON.stringify(newUserData));
     element.remove();
 }
