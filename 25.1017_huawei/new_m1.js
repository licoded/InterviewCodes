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

function multNumsSum_PlanCount_inner(arr, sum, l = 0, r = arr.length-1) {
    if (sum < 0) {
        return 0;
    }
    if (sum === 0) {
        return 1;
    }
    if (l > r) {
        return 0;
    }
    if (arr[l] > sum) {
        return 0;
    }

    let ans = 0;
    for (let i = l; i <= r; i++) {
        const curX = arr[i].x;
        const curC = arr[i].c;
        if (curX > sum) {
            break;
        }
        for (let cc = 1; cc <= curC; cc++) {
            ans += multNumsSum_PlanCount_inner(arr, sum-curX*cc, i+1, r);
        }
    }

    // console.log(arr.slice(l, r+1), sum, l, r, ans);
    return ans;
}

function multNumsSum_PlanCount(arr, sum) {
    arr.sort((a,b) => a-b);
    // console.log(arr)
    const newArr = [];
    arr.forEach((x) => {
        if (newArr.length === 0) {
            newArr.push({x, c:1});
        } else {
            if (newArr[newArr.length-1].x === x) {
                newArr[newArr.length-1].c++;
            } else {
                newArr.push({x, c:1});
            }
        }
    });
    // console.log(newArr);
    const ans = multNumsSum_PlanCount_inner(newArr, sum);
    return ans;
}

(async function () {
    const len = await readNum();
    const arr = await readNumArr();
    const total_coins = await readNum();
    console.log(multNumsSum_PlanCount(arr,total_coins));
    require('process').exit();
})();