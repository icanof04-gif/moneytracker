import { getTransactionCategory } from '../../utils/categories.js'

function CategoryBadge({ categoryId }) {
  const category = getTransactionCategory(categoryId)

  if (!category) {
    return (
      <span className="badge text-bg-secondary">
        {categoryId || 'Categoría desconocida'}
      </span>
    )
  }

  const Icon = category.icon

  return (
    <span
      className={`badge text-bg-${category.color} d-inline-flex align-items-center gap-1`}
    >
      <Icon aria-hidden="true" size={14} />
      {category.name}
    </span>
  )
}

export default CategoryBadge
