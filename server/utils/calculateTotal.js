export function calculateTotal(items = []) {
  return items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0)
}
