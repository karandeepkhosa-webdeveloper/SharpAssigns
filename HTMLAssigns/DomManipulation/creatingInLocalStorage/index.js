// Write your code below:
function handleFormSubmit(event) {
    event.preventDefault();
    let username = event.target.username.value;
    let email = event.target.email.value;
    let phone = event.target.phone.value;

    localStorage.setItem(email, JSON.stringify({ username, email, phone }));

    let newListItem = document.createElement('li');
    newListItem.innerHTML = username + ", " + email + ", " + phone + " <button class='delete-btn'>delete</button>";
    let ulist = document.querySelector('ul');
    ulist.append(newListItem);
}
