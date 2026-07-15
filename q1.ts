let score: number[];
let age:number;
let dise: boolean;
    if (score>=60){
        console.log(`score: ${score} ราคา 60 บาท`);
    }else if(score>=60 && score<=70){
        console.log(`score: ${score} ราคา 120 บาท`);
    }else if(score>=50 && score<=60){
        console.log(`score: ${score} ราคา 100 บาท`);
    }else{
        console.log(`score: ${score} ส่วนลด 10%`);
    }