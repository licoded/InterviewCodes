function main(inputLines) {
    let [line1, line2, line3, line4] = inputLines;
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
    const orderedWeightArr = [];
    let maxMWeight = 0;
    for (let i = 0; i < n; i++) {
        const curW = items[i].weight;
        const curP = items[i].price;

        let insertIdx = 0;
        while(orderedWeightArr[insertIdx] >= curW) {
            insertIdx++;
        }
        orderedWeightArr.splice(insertIdx, 0, curW);
        if (insertIdx < m) {
            maxMWeight += curW;
            const deleteWeight = orderedWeightArr.length > m ? orderedWeightArr[m] : 0;
            maxMWeight -= deleteWeight;
        }

        const curAns = maxMWeight * curP;
        if (curAns > maxAns) {
            maxAns = curAns;
            // console.log(preTotalWeight + curW, curP, curAns);
        }
    }
    
    console.log(maxAns.toString());
}

const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});
const readline = rl[Symbol.asyncIterator]();
const readStr = async () => {
    const {value:lineStr} = await readline.next();
    return lineStr;
}
const readNum = async () => {
    const {value:lineStr} = await readline.next();
    return parseInt(lineStr);
}
const readNumArr = async () => {
    const {value:lineStr} = await readline.next();
    return lineStr.split(' ').map((str) => parseInt(str));
}

(async function () {
    const line1 = await readStr();
    const line2 = await readStr();
    const line3 = await readStr();
    const line4 = await readStr();
    main([line1, line2, line3, line4])
    require('process').exit();
})();