var audio = new Audio('audio/1.mp3');
var sum = 0;
var i = 0;

let test = document.querySelector('#test');

let questions = [
{
text: '1.Как зовут человека на фотографии?',
right: ['Джейми Матиас'],
},
{
text: '2.Как зовут солиста группы BFMV?',
right: ['Мэттью Так'],
},
{
text: '3.В каком году была создана группа?',
right: ['1998'],
},
{
text: '4.Как называется заглавная песня альбома "Bullet for my valentine" ?',
 right: ['Parasite'],
},
{
text: '5.В какой стране создана группа BFMV?',
right: ['Великобритания'],
},
];

for (let question of questions) { //
let div = document.createElement('div');
test.appendChild(div);

let p = document.createElement('p');
p.innerHTML = question.text;
div.appendChild(p);

let input = document.createElement('input');
input.dataset.right = question.right;
div.appendChild(input);
}

let button = document.querySelector('#button');
button.addEventListener('click', function(k) {
let inputs = document.querySelectorAll('#test input');
sum=0;
for (let input of inputs) {
input.classList.remove('correct');
input.classList.remove('incorrect');

if ((input.dataset.right.indexOf(input.value)>=0)&&(input.value!='')) {
input.classList.add('correct')
sum++;
console.log(sum);
if (sum==5)
audio.play();
} else {
input.classList.add('incorrect');
}
}
});
