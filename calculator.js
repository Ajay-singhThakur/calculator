let display = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');
let btnarr = Array.from(buttons);
let string = '';

btnarr.forEach(btn => {
    btn.addEventListener('click', (event) => {
        if (event.target.innerText == 'DEL') {
            string = string.substring(0, string.length - 1);
            display.value = string;
        }
        else if (event.target.innerText == 'AC') {
            string = '';
            display.value = string;
        }
        else if (event.target.innerText == '=') {
            string = eval(string);
            display.value = string;
        }
        else {
            string += event.target.innerText;
            display.value = string;
        }
    })
})
