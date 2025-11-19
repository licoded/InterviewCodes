def work():
    n=int(input())
    a=list(map(int, input().split()))
    t=int(input())
    r=[]
    a.sort()

    def dfs(p, s, c):
        if s == 0:
            r.append(c[:])
            return
        if s < 0:
            return
        for j in range(p, len(a)):
            if j > p and a[j] == a[j-1]:
                continue
            c.append(a[j])
            dfs(j+1, s - a[j], c)
            c.pop()

    dfs(0, t, [])
    print(len(r))

work()