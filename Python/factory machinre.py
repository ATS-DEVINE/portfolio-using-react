n, t = map(int, input().split())
k = list(map(int, input().split()))
l, r = 0, 10**18
while l < r:
    m = (l + r) // 2
    p = sum(m // x for x in k)
    if p >= t:
        r = m
    else:
        l = m + 1
print(l)
