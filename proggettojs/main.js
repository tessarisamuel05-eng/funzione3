function conto(n) {
    if (n <10) {
        console.log('1 cifra')
    } else if (n <100) {
        console.log('2 cifre')
    } else if (n <1000) {
        console.log('3 cifre')
    } else {
        console.log('4 o più cifre')
    }
    
}
conto(555)