
export function addTask(tasks, text, categoryId, id) {
	const newTask = {
		text,
		categoryId,
		id,
		completed: false
	}

	return [...tasks, newTask]
}

export function deleteTask(tasks, id) {
	return tasks.filter((task) => task.id !== id)

}

export function toggleComplete(tasks, id) {

	return tasks.map((task) => task.id === id ? ({ ...task, completed: !task.completed }) : task)

}

export function editTask(tasks, id, newText) {

	return tasks.map((task) => task.id === id ? ({ ...task, text: newText }) : task)

}

export function moveTaskToCategory(tasks, id, newCategoryId) {
	return tasks.map((task) => task.id === id ? ({ ...task, categoryId: newCategoryId }) : task)
}