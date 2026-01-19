class Prime {
    public static void main(String[] args) {
        for (int n = 2; n <= 100; n++) {
            boolean p = true;
            for (int i = 2; i * i <= n; i++)
                if (n % i == 0) p = false;
            if (p) System.out.print(n + " ");
        }
    }
}
