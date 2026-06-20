let github = document.querySelector('.github');

github.addEventListener('click', function () {
    location.assign('https://github.com/shkolnik1234');
})

github.addEventListener('mouseenter', function () {
    anime({
        targets: '.github',
        scale: 1.2,
        duration: 400,
        easing: 'easeOutQuad'
    })
})

github.addEventListener('mouseleave', function () {
    anime({
        targets: '.github',
        scale: 1,
        duration: 400,
        easing: 'easeOutQuad'
    })
})