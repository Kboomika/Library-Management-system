const books = [
    {
        bookNo: "B001",
        bookName: "Harry Potter",
        genre: "Fantasy",
        language: "English",
        copies: 10,
        status: "Available"
    },
    {
        bookNo: "B002",
        bookName: "Ponniyin Selvan",
        genre: "Historical",
        language: "Tamil",
        copies: 5,
        status: "Issued"
    },
    {
        bookNo: "B003",
        bookName: "Wings of Fire",
        genre: "Biography",
        language: "English",
        copies: 7,
        status: "Available"
    },
    {
        bookNo: "B004",
        bookName: "Rich Dad Poor Dad",
        genre: "Finance",
        language: "English",
        copies: 6,
        status: "Available"
    }
];

function searchBook() {

    const input = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const table = document.getElementById("resultTable");

    table.innerHTML = "";

    const result = books.filter(book =>
        book.bookName.toLowerCase().includes(input) ||
        book.bookNo.toLowerCase().includes(input)
    );

    if(result.length === 0){

        table.innerHTML = `
        <tr>
            <td colspan="6">No Book Found</td>
        </tr>
        `;

        return;
    }

    result.forEach(book => {

        table.innerHTML += `
        <tr>
            <td>${book.bookNo}</td>
            <td>${book.bookName}</td>
            <td>${book.genre}</td>
            <td>${book.language}</td>
            <td>${book.copies}</td>
            <td>${book.status}</td>
        </tr>
        `;

    });

}