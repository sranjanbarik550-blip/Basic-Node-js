let a=45
 let b=78
 let c=64
 
 function findGreatest(a, b, c) {
    console.log("a =", a, "b =", b, "c =", c);
    let greatest = a;
    if (b > greatest) greatest = b;
    if (c > greatest) greatest = c;
    console.log("Greatest number is:", greatest);
}

findGreatest(45, 78, 64);