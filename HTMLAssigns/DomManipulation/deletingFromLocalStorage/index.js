// Write your code below:
function handleFormSubmit(event) {
    event.preventDefault();
    let username = event.target.username.value;
    let email = event.target.email.value;
    let phone = event.target.phone.value;


    let uList = document.querySelector('ul')
    let newListItem = document.createElement('li');
    newListItem.classname = 'userInfo';

    newListItem.innerHTML = username + ", " + email + ", " + phone + "<button class='delete-btn'>delete</button>";
    uList.append(newListItem);

    localStorage.setItem(email, JSON.stringify({ username, email, phone }));

    let tempList = document.querySelectorAll('.delete-btn');

    for (let i of tempList){
        i.addEventListener('click', function (event) {
            
                localStorage.removeItem(email);
                i.parentElement.remove();
            
        })

    }

    
}

