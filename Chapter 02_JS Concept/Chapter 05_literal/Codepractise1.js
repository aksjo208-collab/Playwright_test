
import { createInterface } from 'readline';
    const rl = createInterface({ input: process.stdin, output: process.stdout });

    rl.question('Enter first side: ', (f) => {
      rl.question('Enter second side: ', (s) => {
        rl.question('Enter third side: ', (t) => {
          let firstSide = parseInt(f);
          let secondSide = parseInt(s);
          let thirdSide = parseInt(t);
          // your triangle logic here
         


if (f === s && s === t && f === t) {
    
{
        console.log("The triangle is Equilateral ");
}   
    elseif (f === s && s === t) 
        console.log("Triangle is Isosceles ");


    
}
else {
    console.log("The triangle is Scalene");
}


     rl.close();
        });
      });
    });