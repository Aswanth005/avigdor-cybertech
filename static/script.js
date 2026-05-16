// script.js

console.log("Avigdor CyberTech Loaded");

/* Smooth Scroll */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if(target){

            e.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });

        }

    });

});

/* Animated Counter */

const counters = document.querySelectorAll('.stat-box h1');

counters.forEach(counter => {

    const target = parseInt(counter.innerText);

    let count = 0;

    const updateCounter = () => {

        const increment = target / 100;

        if(count < target){

            count += increment;

            counter.innerText = Math.ceil(count) + "+";

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCounter();

});