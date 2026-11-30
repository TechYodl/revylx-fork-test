package probe;

public final class Totals {
  private Totals() {}

  public static long sumCents(long[] cents) {
    long sum = 0;
    for (long c : cents) sum = Math.addExact(sum, c);
    return sum;
  }
}
