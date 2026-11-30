package totals

import "errors"

var ErrOverflow = errors.New("total overflows int64")

func SumCents(cents []int64) (int64, error) {
	var sum int64
	for _, c := range cents {
		next := sum + c
		if (c > 0 && next < sum) || (c < 0 && next > sum) {
			return 0, ErrOverflow
		}
		sum = next
	}
	return sum, nil
}
