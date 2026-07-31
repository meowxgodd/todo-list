export function loadTasks() {

	const raw = localStorage.getItem('tasks')
	const resultRaw = raw !== null ? JSON.parse(raw) : []

	return resultRaw
}


export function saveTasks(tasks) {
	const str = JSON.stringify(tasks)
	localStorage.setItem('tasks', str)

}


export function loadCategories() {
	const rawCategory = localStorage.getItem('categories')
	const resultRawCategory = rawCategory !== null ? JSON.parse(rawCategory) : []
	return resultRawCategory
}

export function saveCategories(categories) {
	const strCategory = JSON.stringify(categories)
	localStorage.setItem('categories', strCategory)
}