// let date = new Date ;
// console.log(date.toString());
// console.log(date.toDateString());
// console.log(date.toJSON());
// console.log(date.toLocaleDateString());
// console.log(date.toLocaleString());
// console.log(date.toLocaleTimeString());
// console.log(typeof date)

// let mycustom = new Date(2025 , 1, 8);
// console.log(mycustom.toString())


// let mycustom = new Date("2025-02-25");//yy/mm/dd 
// console.log(mycustom.toLocaleString())

// //time stamps 

// let timestamps =  Date.now();
// console.log(timestamps)
// console.log(mycustom.getTime())
// console.log(Math.floor(Date.now()/1000))

let newdate = new Date();
// console.log(newdate)
// console.log(newdate.getDate())
// console.log(newdate.getMonth())
// console.log(newdate.getDay())

let c = newdate.toLocaleString('default' , {
    weekday:"narrow",
  
})
console.log(c)