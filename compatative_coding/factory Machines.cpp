#include <bits/stdc++.h>
using namespace std;
int main() {
    long long n, t;
    cin >> n >> t;
    vector<long long> k(n);
    for (auto &x : k) cin >> x;
    long long l = 0, r = 1e18;
    while (l < r) {
        long long m = (l + r) / 2, p = 0;
        for (auto x : k) {
            p += m / x;
            if (p >= t) break;
        }
        if (p >= t) r = m;
        else l = m + 1;
    }
    cout << l;
}