#include <iostream>
using namespace std;
const long long MOD = 1000000007;
int main() {
    int n;
    cin >> n;
    while (n--) {
        long long a, b;
        cin >> a >> b;

        long long ans = 1;
        a %= MOD;
        while (b > 0) {
            if (b % 2 == 1)
                ans = (ans * a) % MOD;

            a = (a * a) % MOD;
            b = b / 2;
        }
        cout << ans << endl;
    }
    return 0;
}

