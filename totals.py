def sum_cents(cents: list[int]) -> int:
    total = 0
    for c in cents:
        if not isinstance(c, int):
            raise TypeError("cents must be integers")
        total += c
    return total
