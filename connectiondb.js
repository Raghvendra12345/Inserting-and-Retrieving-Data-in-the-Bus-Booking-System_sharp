
const connection=require('../utils/db_connection')


const createTable=()=>{
    const userTables=`CREATE TABLE IF NOT EXISTS Users(
         id INT AUTO_INCREMENT PRIMARY KEY,
         name VARCHAR(255) NOT NULL,
         email VARCHAR(255) NOT NULL UNIQUE
    );`
    ;

    const busesTable=`CREATE TABLE IF NOT EXISTS Buses(
          id INT AUTO_INCREMENT PRIMARY KEY,
          busNumber  VARCHAR(50) NOT NULL,
          totalSeats INT NOT NULL,
          availableSeats INT NOT NULL

    );`
    ;
    const bookingsTable=`CREATE TABLE IF NOT EXISTS Bookings(
          id INT AUTO_INCREMENT PRIMARY KEY,
          userId INT NOT NULL,
          busId INT NOT NULL,
          seatNumber INT NOT NULL,
          UNIQUE (busId,seatNumber),
          FOREIGN KEY (userId) REFERENCES Users(id),
          FOREIGN KEY (busId) REFERENCES Buses(id)
        
    );`
    ;
    const paymentsTable=`CREATE TABLE IF NOT EXISTS Payments(
            id INT AUTO_INCREMENT PRIMARY KEY,
            bookingId INT NOT NULL,
            amountPaid DECIMAL(10,2) NOT NULL,
            paymentStatus ENUM('PENDING','SUCCESS','FAILED') NOT NULL,
            FOREIGN KEY (bookingId) REFERENCES Bookings(id)
    );`
    ;
    connection.query(userTables,err=>err && console.log(err.message))
    connection.query(busesTable,err=>err && console.log(err.message))
    connection.query(bookingsTable,err=>err && console.log(err.message))
    connection.query(paymentsTable,err=>err && console.log(err.message))

    console.log("Tables Created")
}
module.exports=createTable
