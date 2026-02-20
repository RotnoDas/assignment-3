function newPrice(currentPrice, discount) {
    if((typeof currentPrice !== 'number' || typeof discount !== 'number') || (discount < 0 || discount > 100)) {
        return 'Invalid';
    }
    let discountPrice = currentPrice * (discount / 100);
    let price = (currentPrice - discountPrice).toFixed(3);
    return price;
}
// let nowPrice = newPrice(500, 200);
// console.log(nowPrice);