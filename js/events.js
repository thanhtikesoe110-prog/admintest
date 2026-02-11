const events = [
         { 
        title: "Chinese New Year", 
        img: "img/chinesenewyear.png", 
        description: "Our YnT Bistro will be closed on 16th and 17th February to celebrate the festive season.We will reopen on 18th February. ✨Wishing you a Happy Chinese New Year filled with joy, good health, and prosperity! 🧧✨"
    },
    { 
        title: "Valentine’s Day ", 
        img: "img/event1.jpeg", 
        description: `Love is in the air… and on your table. 💕Celebrate Valentine’s Day with our Golden Set Menu 💛Golden Set Menu – $88 ✨🥩 Ribeye Steak with Café de Paris sauce🦐 Grilled King Prawns🦪Ocean fresh Oyster 🐟 Salmon Sashimi 🥔 Potato wedges 🥣 Truffle Mushroom Cream Soup 🍨 Banana pudding cake with ice cream Choose 2 Drinks of your choice:🍷 A Glass of Wine🍺 Draft Beerx🍸 Valentine Special Cocktail`
        },

    { 
        title: "🔥 HAPPY MAGIC HOUR🔥", 
        img: "img/5promotion.png", 
        description: "🔥 HAPPY MAGIC HOUR🔥Enjoy Bacardi, Smirnoff, Gilbey Gin, Salitos Tequila, Jägermeister, Jim Beam, Grant’s, Famous Grouse, White & Red Wine, and Orion Lager 🍺🍷."
    },
    { 
        title: "Wine Tasting Event", 
        img: "img/event1.jpeg", 
        description: "Indulge in an exquisite wine tasting experience. Sample a selection of fine wines paired with gourmet appetizers. Expert sommeliers will guide you through the tasting."
    },
    // { 
    //     title: "Wine Tasting Event", 
    //     img: "img/event1.jpeg", 
    //     description: "Indulge in an exquisite wine tasting experience. Sample a selection of fine wines paired with gourmet appetizers. Expert sommeliers will guide you through the tasting."
    // },
    // { 
    //     title: "Live Music Night", 
    //     img: "img/event1.jpeg", 
    //     description: "Enjoy a relaxing evening with live music. Our talented artists will perform a variety of genres, from jazz to acoustic. Great food and drinks available."
    // }
];

// What Going On page number
const itemsPerPage = 3; 
let currentPage = 1;

function displayEvents(page) {
    const container = document.getElementById('event-container');
    if (!container) return; // container  error 

    container.innerHTML = "";
    let start = itemsPerPage * (page - 1);
    let end = start + itemsPerPage;
    let paginatedItems = events.slice(start, end);

    paginatedItems.forEach(event => {
        // cardclick openEventDetails function  event 
        let card = `
            <div class="col-md-6 col-lg-3 py-3">
                <div class="card h-100 shadow-sm border-0" style="cursor: pointer;" 
                     onclick="openEventDetails('${event.title}', '${event.img}', '${event.description.replace(/'/g, "\\'")}')">
                    <img src="${event.img}" class="card-img-top" alt="${event.title}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
                    <div class="card-body text-center">
                        <h6 class="card-title text-dark">${event.title}</h6>
                        <small class="text-muted">Click for details</small>
                    </div>
                </div>
            </div>`;
        container.innerHTML += card;
    });

    setupPagination();
}

function setupPagination() {
    const paginationUl = document.getElementById('pagination');
    if (!paginationUl) return; // paginationUl  error check

    paginationUl.innerHTML = "";
    let pageCount = Math.ceil(events.length / itemsPerPage);

    for (let i = 1; i <= pageCount; i++) {
        let li = document.createElement('li');
        li.className = `page-item ${i === currentPage ? 'active' : ''}`;
        
        li.innerHTML = `<a class="page-link" href="javascript:void(0)">${i}</a>`;
        
        li.addEventListener('click', () => {
            currentPage = i;
            displayEvents(currentPage);
            // Next page event-container
            const eventContainerTop = document.getElementById('event-container');
            if(eventContainerTop) {
                 window.scrollTo({top: eventContainerTop.offsetTop - 100, behavior: 'smooth'});
            }
        });
        paginationUl.appendChild(li);
    }
}

// Event Details Modal Function
function openEventDetails(title, imageSrc, description) {
    document.getElementById('eventModalTitle').innerText = title;
    document.getElementById('modalEventImage').src = imageSrc;
    document.getElementById('modalEventDescription').innerText = description;

    
    // Bootstrap Modal instance
    const eventDetailsModal = new bootstrap.Modal(document.getElementById('eventDetailsModal'));
    eventDetailsModal.show();
}

// Page  displayEvents run
document.addEventListener('DOMContentLoaded', () => {
    displayEvents(currentPage);
});