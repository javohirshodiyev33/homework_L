function countAll(text) {
    let harflar = 0;
    let raqamlar = 0;

    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        
        if ((char >= 'A' && char <= 'Z') || (char >= 'a' && char <= 'z')) {
            harflar++;
        } else if (char >= '0' && char <= '9') {
            raqamlar++;
        }
    }

    return {
        "HARFLAR": harflar,
        "RAQAMLAR": raqamlar
    };
}
console.log(countAll("Hello World"));
console.log(countAll("149990")); 
console.log(countAll("Hello World0077"));