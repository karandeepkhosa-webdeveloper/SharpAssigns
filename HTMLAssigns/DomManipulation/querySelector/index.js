// Write the code as shown in the video below:
let fruits = document.querySelector('.fruits');
fruits.style.backgroundColor = 'gray';
fruits.style.padding = '30px';
fruits.style.margin = '30px';
fruits.style.width = '50%';
fruits.style.padding = '30px';
fruits.style.borderRadius = '5px'
// Write answer to the questions asked below:
document.querySelector('#basket-heading').style.color = 'brown';
let lis = document.querySelectorAll('li');
for (let i = 1; i < lis.length; i += 2) {
    lis[i].style.backgroundColor = 'brown';
    lis[i].style.color = 'white';
}
document.querySelector('ul').style.listStyle = 'none';