export function addCategory(categories, name, id) {
	const newCategory = {
		name,
		id
	}
	return [...categories, newCategory]
}

export function deleteCategory(categories, id) {
	return categories.filter((category) => category.id !== id)
}

export function editCategory(categories, id, newName) {
	return categories.map((category) => category.id === id ? ({ ...category, name: newName }) : category)
}