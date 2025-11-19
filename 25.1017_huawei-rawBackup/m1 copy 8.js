function multNumsSum_PlanCount_inner(arr, sum, l = 0, r = arr.length-1, preArr = []) {
    if (sum < 0) {
        return 0;
    }
    if (sum === 0) {
        console.log(preArr.filter((x) => x.cc > 0));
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
            preArr.push({i, curX, cc});
            ans += multNumsSum_PlanCount_inner(arr, sum-curX*cc, i+1, r, preArr);
            preArr.pop();
        }
    }

    // console.log(arr.slice(l, r+1), sum, l, r, ans);
    return ans;
}

function multNumsSum_PlanCount(arr, sum) {
    arr.sort();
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
    console.log(newArr);
    const ans = multNumsSum_PlanCount_inner(newArr, sum);
    return ans;
}

console.log(multNumsSum_PlanCount([3,3,3], 4));
console.log(multNumsSum_PlanCount([2,5,4,5,3,7,1,4], 8));