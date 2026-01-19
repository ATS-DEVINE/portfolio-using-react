class Largest {
    static int max(int[] a) {
        int m = a[0];
        for (int x : a) if (x > m) m = x;
        return m;
    }
    public static void main(String[] args) {
        System.out.println(max(new int[]{3, 9, 2, 7}));
    }
}
