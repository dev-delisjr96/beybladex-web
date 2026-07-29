// Tiny classnames joiner shared by every primitive — avoids pulling in a
// dependency for `cx('a', condition && 'b', className)`.
export function cx(...values) {
  return values.filter(Boolean).join(' ')
}
