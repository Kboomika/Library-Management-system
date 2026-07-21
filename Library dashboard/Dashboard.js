// Sample Dashboard Data
const libraryData = {
    totalBooks: 500,
    availableBooks: 320,
    issuedBooks: 180,
    returnedBooks: 150,
    genres: 12,
    languages: 5,
    copies: 850,
    users: 250,
    mostBorrowedBook: "Harry Potter",
    issuedToday: 8,
    returnedToday: 5
};

// Display Data on Dashboard
document.getElementById("totalBooks").textContent = libraryData.totalBooks;
document.getElementById("availableBooks").textContent = libraryData.availableBooks;
document.getElementById("issuedBooks").textContent = libraryData.issuedBooks;
document.getElementById("returnedBooks").textContent = libraryData.returnedBooks;
document.getElementById("genres").textContent = libraryData.genres;
document.getElementById("languages").textContent = libraryData.languages;
document.getElementById("copies").textContent = libraryData.copies;
document.getElementById("users").textContent = libraryData.users;
document.getElementById("mostBook").textContent = libraryData.mostBorrowedBook;
document.getElementById("todayIssue").textContent = libraryData.issuedToday;
document.getElementById("todayReturn").textContent = libraryData.returnedToday;

// Welcome Message
window.onload = function () {
    alert("Welcome to Library Dashboard!");
};