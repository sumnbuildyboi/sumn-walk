// Returns the items shown on one page. Pages start at 1.
export function getPage(items, page, pageSize) {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return items.slice(start, end + 1);
}

// Returns how many pages are needed to show every item.
export function pageCount(total, pageSize) {
  return Math.ceil(total / pageSize);
}
