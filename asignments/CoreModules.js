//#region Question 1

// const path = require('node:path');

// console.log(__filename);
// console.log(__dirname);

//#endregion


//#region Question 2

// const path = require('node:path');

// console.log(path.basename("/user/files/report.pdf"));

//#endregion


//#region Question 3

// const path = require('node:path');

// const parspath = { dir: "/folder", name: "app", ext: ".js"} ;
// console.log(path.format(parspath));

//#endregion


//#region Question 4

// const path = require("node:path");

// console.log(path.extname("/docs/readme.md" ));

//#endregion

//#region Question 5

// const path = require('node:path');

// console.log(path.parse("/home/app/main.js"));

//#endregion

//#region Question 6

// const path = require('node:path');
// console.log(path.isAbsolute("/home/user/file.txt"));

//#endregion


//#region Question 7

// const path = require('node:path');
// console.log(path.join( "src", "components", "App.js" ));

//#endregion


//#region Question 8

// const path = require('node:path');
// console.log(path.resolve("./index.js"));

//#endregion

//#region Question 9

// const path = require('node:path');
// console.log(path.join("/folder1","folder2/file.txt"));

//#endregion



//#region Question 10

// const fs = require('fs');

// fs.unlink("/path/to/file.txt" , (err)=>{
//     if(err){
//         console.log(err);

        
//     }
//     else{
//         console.log("The file.txt is deleted.");
        
//     }
// });
    


//#endregion


//#region Question 11

// const fs = require('fs');
// fs.writeFile('src.txt' ,'Hello World',(err)=>{

//     if(err){
//         console.log(err.message);
//     }
//     else{
//         console.log('success!');
        
//     }

// });
//#endregion




//#region Question 12
//  const eventt= require('events');
//  const myevent = new eventt();

//  myevent.on('start',()=>{
//     console.log('Welcome event triggered!');
    
//  });

//  myevent.emit('start');



//#endregion

//#region Question 13

// const Eventt= require('events');
// const myEvent = new Eventt()

// myEvent.on('login',(username)=>{
//     console.log('User logged in:',username);
    
// });

// myEvent.emit('login','Ahmed');
//#endregion

//#region Question 14

// const fs = require('fs');
// fs.writeFileSync('note.txt','this is a note!');
// const note=fs.readFileSync('./note.txt' , 'utf-8');

// console.log(note);


//#endregion

//#region Question 15

// const fs = require('fs');
// fs.writeFile('./async.txt','Async Save',(err)=>{
//     console.log(err);
    
// });
//#endregion

//#region Question 16

// const fs = require('fs');

// const exist=fs.existsSync('./note.txt')

// console.log(exist);

//#endregion

//#region Question 17

// const os = require('os');

// console.log({osPlatform:os.platform() , osArch:os.arch()});

//#endregion





//#region Question 18

// const fs = require('fs');

// const stream = fs.createReadStream('./big.txt','utf-8');
// stream.on('data',(chunk)=>{
//     console.log(chunk);
    
// },
// (err)=>{
//     console.log(err);
    
// });
//#endregion



//#region Question 19

// const fs = require('node:fs');

// function copyfiles(source,dest) {
//     const read = fs.createReadStream(source);
//     const write = fs.createWriteStream(dest);

//     read.pipe(write);

//     write.on('finish',()=>{
//         console.log('File copied using streams');
        
//     });
// }



// copyfiles('./source.txt','./dest.txt');

//#endregion


//#region Question 20

// const fs = require('node:fs');
// const creatGzip = require('node:zlib');

// const read = fs.createReadStream('./source.txt');
// const write = fs.createWriteStream('./dest.txt.gz');
// const zip = creatGzip.createGzip();

// read.pipe(zip).pipe(write);

// write.on('finish',()=>{
//     console.log('File compressed successfully');
    
// })

//#endregion


