function parse(str) {
    const sta = [];
    for (let i = 0; i < str.length; i++) {
        if (str[i] === '[') {
            sta.push([]);
        } else if (str[i] === ']') {
            const last = sta.pop();
            if (sta.length === 0) {
                return last;
            } else {
                sta[sta.length-1].push(last);
            }
        } else {
            if (sta.length <= 0) {
                throw new Error('unknow case');
            }
            let j = i;
            for ( ; j < str.length; j++) {
                if (str[j] === '[' || str[j] === ']') {
                    break;
                }
            }
            // print('-'+str.slice(i,j)+'-');
            const newArr = str.slice(i,j)
                .split(',')
                .filter((s) => s!='')
                .map((s) => parseInt(s));
            print(newArr.join(', '));
            sta[sta.length-1].push(...newArr);
            i = j-1;
        }
    }
}

// function logNestedNumArr(arr, joiner = ', ') {

// }

const a = '[1,2,3]'
print(parse(a).join(' '));

const b = '[1,2,[3,[4]],5]'
print(parse(b).join(' '));