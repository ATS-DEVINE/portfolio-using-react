#include <iostream>
using namespace std;
int power(int a, int b) {
    int ans = 1;
    for(int i = 1; i <= b; i++)
        ans = ans * a; 
    return ans;
}
int main() {
    int a, b;
    cout << "Enter base (a): ";
    cin >> a;
    cout << "Enter exponent (b): ";
    cin >> b;
    int result = power(a, b); 
    cout << a << "^" << b << " = " << result << endl;
    return 0;
}