
process.stdin.resume();
process.stdin.setEncoding('utf-8');
let input = '';
process.stdin.on('data', (data) => {
    input += data;
});

function add2Map(x, m) {
    if (!m.has(x)) {
        m.set(x, 0);
    }
    m.set(x, m.get(x)+1);
}
const totalSet = new Set(), cpu1Map = new Map(), cpu2Map = new Map();

function calcAns() {
    let totalExchangeTimes = 0;
    const orderedArr = [...totalSet].sort();
    let m1ExchangeArr = [];
    let m2ExchangeArr = [];
    for (const x of orderedArr) {
        const n1 = cpu1Map.get(x) || 0;
        const n2 = cpu2Map.get(x) || 0;
        if (n1 == n2) {
            continue;
        } else {
            // minElem = Math.min(minElem, x);
            const diffNum = Math.abs(n1-n2);
            // console.log(x, n1, n2, diffNum, totalExchangeTimes);
            if (diffNum & 1) {
                return "-1";
            } else {
                totalExchangeTimes += diffNum/2;
                const m1_or_m2 = n1 > n2 ? m1ExchangeArr : m2ExchangeArr;
                for (let i = 0; i < diffNum/2; i++) {
                    m1_or_m2.push(x);
                }
            }
        }
    }
    
    const minElem = Math.min(m1ExchangeArr[0], m2ExchangeArr[0]);
    if (m1ExchangeArr[0] != minElem) {
        [m1ExchangeArr, m2ExchangeArr] = [m2ExchangeArr, m1ExchangeArr];
    }
    let ans = 0;
    ans += minElem;
    m1ExchangeArr.shift();
    m2ExchangeArr.pop();
    while (m1ExchangeArr.length > 0 && m2ExchangeArr.length > 0) {
        const cur_minElem = Math.min(m1ExchangeArr[0], m2ExchangeArr[0]);
        if (m1ExchangeArr[0] != cur_minElem) {
            [m1ExchangeArr, m2ExchangeArr] = [m2ExchangeArr, m1ExchangeArr];
        }
        ans += Math.min(2*minElem, cur_minElem);
        m1ExchangeArr.shift();
        m2ExchangeArr.pop();
    }
    
    
    return ans.toString();
}

process.stdin.on('end', () => {
    let [line1, line2] = input.split('\n');
    const cpu1_arr = line1.split(',').map((str) => parseInt(str));
    const cpu2_arr = line2.split(',').map((str) => parseInt(str));
    /**
     * 待实现函数，在此函数中填入答题代码
     * doFunc()
     */
    /**
     * 1. find diff elems
     * 2. choose the min diff elem to exchange
     */
    cpu1_arr.forEach((x) => {
        add2Map(x, cpu1Map);
        totalSet.add(x);
    });
    cpu2_arr.forEach((x) => {
        add2Map(x, cpu2Map);
        totalSet.add(x);
    });
    
    // console.log(cpu1_arr, cpu2_arr);
    // console.log(cpu1Map, cpu2Map);
    // console.log()
    
    console.log(calcAns());
    
    process.exit();
});
