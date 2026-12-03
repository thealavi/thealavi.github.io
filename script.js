
const $=id=>document.getElementById(id);

$('start').onclick=()=>{
$('question').classList.add('hidden');
$('loading').classList.remove('hidden');

let n=0;

const timer=setInterval(()=>{
n++;
$('progress').style.width=n+'%';
$('percent').textContent=n+'%';

if(n>=100){
clearInterval(timer);

setTimeout(()=>{
$('loading').classList.add('hidden');
$('final').classList.remove('hidden');
},450);
}
},35);
};

$('reveal').onclick=()=>{
$('message').classList.add('open');
$('reveal').classList.add('hidden');
};
