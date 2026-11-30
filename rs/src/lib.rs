pub fn sum_cents(cents: &[i64]) -> Option<i64> {
    cents.iter().try_fold(0i64, |acc, c| acc.checked_add(*c))
}
