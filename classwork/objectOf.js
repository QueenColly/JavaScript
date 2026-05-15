const prompt = require("prompt-sync")();


 const title = prompt("Enter a title: ");
 const author = prompt("Enter authors name: ");
 const year = prompt("Enter year: ");
 const genre = prompt( "Enter genre: ");



const book ={

      title : title,
      author: author,
      year : year,
      genre : genre


}

console.log(book);
