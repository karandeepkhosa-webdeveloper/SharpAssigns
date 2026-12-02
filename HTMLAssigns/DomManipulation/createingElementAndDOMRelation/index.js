// Write your code below:
let newEl = document.createElement('h3');
let newElText = document.createTextNode("Buy high quality organic fruits online");
newEl.appendChild(newElText);
newEl.style.fontStyle = 'italic';

let div1 = document.querySelector('div');
div1.appendChild(newEl);

let p = document.createElement('p');
let t = document.createTextNode("Total fruits: 4");
p.appendChild(t);

let div2 = document.querySelectorAll('div')[1];
let ulist = document.querySelector('ul');
div2.insertBefore(p, ulist);
p.setAttribute('id',"fruits-total");

let newElement = document.createElement('li');
newElement.innerHTML = "fruit <button>clickme</button> <button>clickme2</button>";
console.log(newElement.firstChild.textContent);
