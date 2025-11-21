
let hbtn = document.querySelector('button');
let big = document.querySelector('.bigHeart');

hbtn.addEventListener('click', () => {
    big.classList.add('showHeart')
      
    setTimeout( () => {
        big.classList.remove('showHeart');
    }, 600); 

}); 