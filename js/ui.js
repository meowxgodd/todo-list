export function renderCategories(categories, onDelete) {
	const categoriesContainer = document.getElementById('categories')
	categoriesContainer.replaceChildren()
	categories.forEach(category => {
		const spanEl = document.createElement('span')
		spanEl.textContent = category.name

		const blockCategory = document.createElement('div')
		const btnCategory = document.createElement('button')
		btnCategory.textContent = 'Удалить'
		btnCategory.addEventListener('click', () => onDelete(category.id))

		blockCategory.appendChild(spanEl)
		blockCategory.appendChild(btnCategory)
		categoriesContainer.appendChild(blockCategory)
	});
}

export function renderTasks(tasks, onDelete, onToggle) {
	const selectEl = document.getElementById('categorySelect')
	const tasksContainer = document.getElementById('tasks')
	tasksContainer.replaceChildren()

	tasks.forEach(task => {
		const blockTasks = document.createElement('div')

		const spanTask = document.createElement('span')
		spanTask.textContent = task.text
		spanTask.classList.toggle('completed', task.completed)
		blockTasks.appendChild(spanTask)


		const btnDeletedTasks = document.createElement('button')
		btnDeletedTasks.textContent = 'Удалить'
		btnDeletedTasks.addEventListener('click', () => onDelete(task.id))
		blockTasks.appendChild(btnDeletedTasks)

		const btnToggleTask = document.createElement('button')
		btnToggleTask.textContent = '✓'
		btnToggleTask.addEventListener('click', () => onToggle(task.id))
		blockTasks.appendChild(btnToggleTask)

		const btnSelect = document.createElement('button')
		btnSelect.textContent = 'Добавить в папку'
		btnSelect.addEventListener('click', () => {
			selectEl.dataset.taskId = task.id
			selectEl.style.display = 'block'
		})
		blockTasks.appendChild(btnSelect)

		tasksContainer.appendChild(blockTasks)
	})
}


export function renderCategorySelect(categories) {
	const selectEl = document.getElementById('categorySelect')
	selectEl.replaceChildren()
	categories.forEach(category => {

		const options = document.createElement('option')
		options.value = category.id
		options.textContent = category.name

		selectEl.appendChild(options)

	})

}