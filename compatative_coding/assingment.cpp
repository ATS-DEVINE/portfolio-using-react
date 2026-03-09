#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        int count = 0;
        for (int j = 1; j * j <= x; j++) {
            if (x % j == 0) {
                count++;
                if (j != x / j) count++;
            }
        }
        cout << count << '\n';
    }
    return 0;
}