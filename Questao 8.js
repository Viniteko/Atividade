let v1 = 15;
let v2 = 50;
let v3 = 5;

if (v1 > v2 && v1 > v3) {
    if (v2 > v3) {
        console.log("Ordem: " + v1 + ", " + v2 + ", " + v3);
    } else {
        console.log("Ordem: " + v1 + ", " + v3 + ", " + v2);
    }
} else if (v2 > v1 && v2 > v3) {
    if (v1 > v3) {
        console.log("Ordem: " + v2 + ", " + v1 + ", " + v3);
    } else {
        console.log("Ordem: " + v2 + ", " + v3 + ", " + v1);
    }
} else {
    if (v1 > v2) {
        console.log("Ordem: " + v3 + ", " + v1 + ", " + v2);
    } else {
        console.log("Ordem: " + v3 + ", " + v2 + ", " + v1);
    }
}