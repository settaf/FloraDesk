
const books = [
    {
        id: 1,
        title: "Clean Code",
        author: "Robert C. Martin",
        category: "Programming",
        available: true,
        reviews: [
            { reader: "Amine", rating: 5 },
            { reader: "Sara", rating: 4 },
            { reader: "Yassine", rating: 5 }
        ]
    },
    {
        id: 2,
        title: "The Pragmatic Programmer",
        author: "David Thomas",
        category: "Programming",
        available: false,
        reviews: [
            { reader: "Omar", rating: 4 },
            { reader: "Meriem", rating: 5 }
        ]
    },
    {
        id: 3,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Personal Development",
        available: true,
        reviews: [
            { reader: "Sara", rating: 5 },
            { reader: "Omar", rating: 3 },
            { reader: "Amine", rating: 4 }
        ]
    },
    {
        id: 4,
        title: "Deep Work",
        author: "Cal Newport",
        category: "Personal Development",
        available: true,
        reviews: [
            { reader: "Yassine", rating: 4 },
            { reader: "Meriem", rating: 5 }
        ]
    },
    {
        id: 5,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        category: "Fantasy",
        available: false,
        reviews: [
            { reader: "Amine", rating: 5 },
            { reader: "Omar", rating: 5 },
            { reader: "Sara", rating: 4 }
        ]
    }
];


// //func 1
// function getBooksByCategory(books, category) {
//     let tab;
//     tab = books.filter(book => book.category == category);
//     // console.log(tab);

// }
// getBooksByCategory(books, "Programming");



// //func2
// function getReaderReviews(books, reader) {
//     let tab = [];
//     books.forEach((book) => {
//         let obj = {
//             titre: "",
//             rate: ""

//         }
//         book.reviews.forEach((item) => {
//             if (item.reader == reader) {
//                 obj.rate = item.rating;
//                 obj.titre = book.title;
//                 tab.push(obj)
//             }
//         })

//     })
//     console.log(reader)
//     console.log(tab)
// }
// getReaderReviews(books, "Amine")




// //func3
// function getHighlyRatedBooks(books) {
//     let tab2 = [];
//     books.forEach((book) => {
//         let tab = [];


//         book.reviews.forEach((item) => {
//             tab.push(item.rating);
//         })
//         let sum = tab.reduce((a, b) => a + b, 0);
//         let moyenn = sum / tab.length;
//         if (moyenn >= 4.5) tab2.push(book);


//     })
//     // console.log(tab2)
// }
// getHighlyRatedBooks(books)


// //func 4
// function getBestRatedBook(books) {
//     let max = 0;
//     let obj;
//     books.forEach((book) => {
//         let tab = [];


//         book.reviews.forEach((item) => {
//             tab.push(item.rating);
//         })
//         console.log(tab)
//         let sum = tab.reduce((a, b) => a + b, 0);
//         let moyenn = sum / tab.length;
//         if (moyenn >= max) {
//             max = moyenn;
//             obj = book;
//         }



//     })
//     console.log(obj)
// }
// getBestRatedBook(books);



// //func5


// function getMostActiveReader(books) {

// }


//func 6

function getCategoryStatistics(books) {
    let array=[];
    books.forEach((book) => {
        let categ = book.category;
        let tab = books.filter((item) => item.category == categ);
        console.log(tab)

        let acc = 0;
        
        tab.forEach((item) => {
            
            let sum;

            let obj = {
                nbr: 0,
                ratingGen: 0
            };
            acc++;
            let tab1 = [];


            item.reviews.forEach((item) => {
                tab1.push(item.rating);
            })
            console.log(tab)
            let sum1 = tab1.reduce((a, b) => a + b, 0);
            let moyenn = sum1 / tab1.length;
            sum += moyenn;
            obj.nbr = acc;
            obj.ratingGen = sum;
            array.push(obj)



        })
        
    })
    console.log(array)
}
getCategoryStatistics(books);