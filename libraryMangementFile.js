
// A base class to manage Library items
//------------------------------------------
class LibraryItem {
    constructor (title, id, isAvailable){            // Constructor initializes the shared properties for all library items

    this.title = title;          // The title of the item 
        this.id = id;                // Unique ID for tracking
        this.isAvailable = isAvailable;  // Availability status
    }


  //Method to check whether item is available or already checked out
  checkOut(){
     if (this.isAvailable) {
       console.log(`${this.title} is available`);
       console.log(`Checking out the title ${this.title}`)  
       this.isAvailable = false; // Mark item as checked out
     } else {
       console.log(`${this.title} is checked out`);  // Item is already checked out
     }
   }
  
  // method to check item is returned 
  returnItem(){
     console.log(`${this.title} has been returned `);  // if item is available , it's returned to Library
     this.isAvailable = true;      // Mark item as available again
    }
}
//-------------------------------------------
//child class for Books
//-------------------------------------------

class Book extends LibraryItem{
    constructor(title, id, isAvailable, author, genre){               // Book constructor includes additional, book-specific properties 
        super(title, id, isAvailable);   //common properties from parent class
        this.author = author;
        this.genre = genre;
    }
    
    // Method to print details specific to the book
    bookInfo(){
        console.log(`${this.title} - Author : ${this.author} , Genre: ${this.genre}`); 
    }
}

//-------------------------------------------
//child class for DVD
//-------------------------------------------

class DVD extends LibraryItem{
    constructor(title, id, isAvailable, director, duration){         // DVD constructor includes director, duration
        super(title, id, isAvailable); // Shared properties
        this.director = director;
        this.duration = duration;
    }

  // Method to show details specific to DVDs
    dvdInfo(){
        console.log(`${this.title} - Director is: ${this.director} , Duration : ${this.duration} minutes.`);
    }
}

//-------------------------------------------
//child class for Magazine
//-------------------------------------------
class Magazine extends LibraryItem{                      // Magazine constructor includes issue number , publisher
    constructor(title, id, isAvailable, issueNumber, publisher){
        super(title, id, isAvailable); // Shared properties
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }

 // Method to show magazine details
    magazineInfo(){
        console.log(`${this.title} - issue : ${this.issueNumber} ,  Publisher: ${this.publisher}`);
    }
}


//-------------------------------------------
//Instantiating objects and testing methods
//-------------------------------------------
// Create a Book instance
const book2 = new Book(
  "To Kill a Mockingbird",
  501,
  true,
  "Harper Lee",
  "Fiction"
);

// Test the unique and shared methods:
book2.bookInfo();     
book2.checkOut();     
book2.returnItem();   

// Create a DVD instance
const dvd1 = new DVD(
    "The Titanic",
    147,
    false,
    "James Cameron",
    194
);
// Test methods for DVD
dvd1.dvdInfo();
dvd1.checkOut();
dvd1.returnItem();

// Create a Magazine instance
const magazine1 = new Magazine(
    "Vogue",
    57,
    true,
    189,
    "Condé Nast"
);
// Test methods for Magazine
magazine1.magazineInfo();
magazine1.checkOut();
magazine1.returnItem();