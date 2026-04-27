const searchInput = document.getElementById('searchBox');
if (searchInput) {
    searchInput.addEventListener('keyup', function() {
        let filter = searchInput.value.toLowerCase();
        let cards = document.querySelectorAll('.dest-card');
        
        cards.forEach(card => {
            let title = card.querySelector('h3').innerText.toLowerCase();
            if (title.includes(filter)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        let name = document.getElementById('name').value.trim();
        let email = document.getElementById('email').value.trim();
        let message = document.getElementById('message').value.trim();

        if (name === "" || email === "" || message === "") {
            formMessage.innerText = "Please fill out all fields.";
            formMessage.style.color = "#ff4757";
            return;
        }
    
        if (!email.includes('@') || !email.includes('.')) {
            formMessage.innerText = "Please enter a valid email address.";
            formMessage.style.color = "#ff4757";
            return;
        }
    
        formMessage.innerText = "Thank you, " + name + "! We will contact you shortly to confirm your booking.";
        formMessage.style.color = "#2ed573";
        contactForm.reset();
    });
}