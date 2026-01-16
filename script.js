/** @type {HTMLInputElement} */
const container = document.getElementById("catalog-container");
/** @type {HTMLInputElement} */
const searchButton = document.getElementById("search_btn");
/** @type {HTMLInputElement} */
const searchInput = document.getElementById("search_input");

const books = [
    { title: "Java Head First", author: "Kathy Sierra"},
    { title: "Clean Code", author: "Robert Martin" },
    { title: "book2", author: "Kathy Sierra"},
    { title: "awndka", author: "Robert Martin" },
    { title: "aefrsg", author: "Kathy Sierra"},
    { title: "ijbroef", author: "Robert Martin" },
];

searchButton.addEventListener('click', function() {
    const term = searchInput.value.toLowerCase()
    
    const filteredBooks = books.filter(book => {
        return book.title.toLowerCase().includes(term);
    })

    displayBooks(filteredBooks)
});

function displayBooks(bookList) {
    container.innerHTML = ''; 

    bookList.forEach(book => {
        const cardHTML = `
            <article class="card">
                <div class="container">
                    <h4><b>${book.title}</b></h4>
                    <p>${book.author}</p>
                    <button>Buy</button>
                </div>
            </article>
        `;
        container.innerHTML += cardHTML;
    });
}

displayBooks(books);