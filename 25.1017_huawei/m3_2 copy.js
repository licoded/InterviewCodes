const input = `6
2,11,3,6,5,8
5,9,3,9,7,5
3`
let [line1, line2, line3, line4] = input.split('\n');
    /**
     * 待实现函数，在此函数中填入答题代码
     * doFunc()
     */
    const [n] = line1.split(' ').map((str) => parseInt(str));
    const weights = line2.split(',').map((str) => parseInt(str));
    const prices = line3.split(',').map((str) => parseInt(str));
    const [m] = line4.split(' ').map((str) => parseInt(str));
    
    const items = [];
    let totalWeight = 0;
    for (let i = 0; i < n; i++) {
        totalWeight += weights[i];
        items.push({weight: weights[i], price: prices[i]});
    }
    items.sort((x, y) => y.price-x.price);
    
    let maxAns = BigInt(0);
    let preTotalWeight = BigInt(0);
    for (let i = 0; i < n; i++) {
        const curW = BigInt(items[i].weight);
        const curP = BigInt(items[i].price);
        if (i+1 > m) {
            continue;
        }
        const curAns = (preTotalWeight + curW) * curP;
        if (curAns > maxAns) {
            maxAns = curAns;
            // console.log(preTotalWeight + curW, curP, curAns);
        }
        preTotalWeight += curW;
    }
    
    console.log(maxAns.toString());