const weights = [1,2,3]
    const prices = [4,5,6]
    
    const items = [];
    for (let i = 0; i < weights.length; i++) {
        items.push({weight: weights[i], price: prices[i]});
    }
    items.sort((x, y) => y.price-x.price);
    console.log(items);