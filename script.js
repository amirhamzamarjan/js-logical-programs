let bangla = 55
let english = 50



if (bangla < 33 || english < 33){
    console.log("Fail");
}
else if(bangla >= 33 && bangla <= 40){
    console.log("c");
    
}
else if(bangla >= 41 && bangla <= 50){
    console.log("B-");
    
}
else if(bangla >= 51 && bangla <= 60){
    console.log("B");
    
}
else if(bangla >= 61 && bangla <= 70){
    console.log("A-");
    
}
else if(bangla >= 71 && bangla <= 79){
    console.log("A");
    
}
else if(bangla >= 80 && bangla <= 100){
    console.log("A+");
    
}

else if(english >= 33 && english <= 40){
    console.log("c");
    
}
else if(english >= 41 && english <= 50){
    console.log("B-");
    
}
else if(english >= 51 && english <= 60){
    console.log("B");
    
}
else if(english >= 61 && english <= 70){
    console.log("A-");
    
}
else if(english >= 71 && english <= 79){
    console.log("A");
    
}
else if(english >= 80 && english <= 100){
    console.log("A+");
}

else{
    let total = bangla + english ;
    let average = total / 2;

    if (average >= 33 && average <=40) {
        console.log("c");
    }
    else if (average >= 41 && average <= 50) {
        console.log("B-");
    }
    else if (average >= 51 && average <= 60) {
        console.log("A-");
    }
    else if (average >= 61 && average <= 70) {
        console.log("A-");
    }
    else if (average >= 71 && average <= 79) {
        console.log("A");
    }
    else if (average >= 80 && average <= 100) {
        console.log("A+");
    }
    
}
