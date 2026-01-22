#include <iostream>
using namespace std;

int stack[5];
int top = -1;

int main() {

    stack[++top]=10;
    stack[++top]=20;


    cout<<"pop" << stack[--top]<<endl;

    cout<<"top element" << stack[top]<<endl;

    return 0;
}




