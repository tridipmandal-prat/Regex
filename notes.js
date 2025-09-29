import fs from 'fs';

//let str ="jhfds oIsdjhfoiq uhpqih Keiheh error: the needed content ; jhffh e fufhi hsi f : iqjwd ; error: gh ;";

(function (){
   fs.readFile('./abc.log','utf-8',(err, data)=>{
       const regex = /(?<=error:).*?(?=;)/g;
       for(const match of data.matchAll(regex)){
          console.log(match[0]);
       }
   })
})();

// let regex = /(?<=error:).*?(?=;)/;

// let rgx1 = /[A-Z]/g
// console.log(str.match(regex));

// for(const match of str.matchAll(rgx1)){
//     console.log(match);
// }