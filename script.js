document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById('bookForm');
  const bookList = document.getElementById('bookList');
  let books = []; // Store all books here

  // Fetch books from API on load
  fetch('https://bookstore-api-six.vercel.app/api/books')
    .then(response => response.json())
    .then(data => {
      books = data; // Assign API data to local array
      books.sort((a, b) => a.title.localeCompare(b.title));
      renderTable();
    })
    .catch(error => console.error('Error fetching books from API:', error));

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // define event Listener which is the submit button; prevent default called within a listener it cancels the default action of reloading the page

    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();
    const publisher = document.getElementById('publisher').value.trim();
    //getElement selects the HTML id, .value get the text from the HTML element, .trim removes white spaces


    // add all detail otherwise entries not added, && operator returns true if its operands are truthy
    if (title && author && publisher) {
      const newBook = { title, author, publisher }; //ALL conditions met "push"/add book entries ( .push add elements to array)
      books.push(newBook);
      books.sort((a, b) => a.title.localeCompare(b.title)); //sort elements in an array in ABC order by book title
      renderTable(); //updates the HTML display
      form.reset(); //clears all input forms
    }
  });
//reactive HTML table e/Shiny application user interface
  function renderTable() {
    bookList.innerHTML = ''; //clears existing content, prevents duplicate data being entered

    books.forEach((book, index) => { // Loop iterates over each book object within the books array(list of elements)
      const row = document.createElement('tr'); //new HTML table row element created
      row.innerHTML = `
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${book.publisher}</td>
        <td><button class="delete-btn" data-index="${index}">Delete</button></td>
      `;// Titles on the Table and delete button

      row.querySelector('.delete-btn').addEventListener('click', function () { // event listener activates the "click" for the delete
        const idx = this.getAttribute('data-index');
        books.splice(idx, 1); // splice used to remove book at specified idx from the array
        renderTable();  // re-render the sorted table HTML
      });
//newly constructed table (row) is appended as a child to the bookList element, effectively adding it to the table in the HTML document
      bookList.appendChild(row);
    });
  }
});
// Add a click event Listener to toggle color theme of application
const toggleColorButton = document.querySelector('#toggle-color'); // use querySelector to select the button
toggleColorButton.addEventListener('click',function() {
    document.body.classList.toggle('dark-mode');
}); // Dark mode toggle

