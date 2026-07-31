import { addTask, deleteTask, toggleComplete, editTask, moveTaskToCategory } from '/js/tasks.js'
import { addCategory, deleteCategory, editCategory } from '/js/categories.js'
import { loadTasks, saveTasks, loadCategories, saveCategories } from '/js/storage.js'
import { renderCategories, renderTasks, renderCategorySelect } from '/js/ui.js'


let tasks = loadTasks()
let categories = loadCategories()




const taskIds = tasks.map(task => task.id)
let nextTaskId = taskIds.length === 0 ? 1 : Math.max(...taskIds) + 1

const categoryIds = categories.map(category => category.id)
let nextCategoryId = categoryIds.length === 0 ? 1 : Math.max(...categoryIds) + 1


function renderAll() {
	renderTasks(tasks, onDeleteTask, onToggleTask);
	renderCategories(categories, onDeleteCategory);
	renderCategorySelect(categories);
}


function onDeleteTask(id) {
	tasks = deleteTask(tasks, id)
	saveTasks(tasks)
	renderAll()
}

function onToggleTask(id) {
	tasks = toggleComplete(tasks, id)
	saveTasks(tasks)
	renderAll()
}



function onDeleteCategory(id) {
	categories = deleteCategory(categories, id)
	saveCategories(categories)
	renderAll()
}


const selectEl = document.getElementById('categorySelect');

selectEl.addEventListener('change', () => {
	const taskId = Number(selectEl.dataset.taskId);
	const newCategoryId = Number(selectEl.value);

	tasks = moveTaskToCategory(tasks, taskId, newCategoryId);
	saveTasks(tasks);
	renderAll();

	selectEl.style.display = 'none';
});

renderAll();


const addTaskInput = document.getElementById('addTask');
const btnAddTask = document.getElementById('btnAddTask');

btnAddTask.addEventListener('click', () => {
	const text = addTaskInput.value.trim();

	if (text.length !== 0) {
		tasks = addTask(tasks, text, null, nextTaskId);
		nextTaskId++
		saveTasks(tasks)
		renderAll()
		addTaskInput.value = ''
	}

});

const addCategoryInput = document.getElementById('createCategoryInput');
const btnAddCategory = document.getElementById('createCategory');

btnAddCategory.addEventListener('click', () => {
	const text = addCategoryInput.value.trim();

	if (text.length !== 0) {
		categories = addCategory(categories, text, nextCategoryId);
		nextCategoryId++
		saveCategories(categories)
		renderAll()
		addCategoryInput.value = ''
	}

});

const filterTasks = document.getElementById('filterTasks')
filterTasks.addEventListener('input', () => {
	const query = filterTasks.value.trim().toLowerCase()
	const tasksFilter = tasks.filter((task) => task.text.toLowerCase().includes(query))
	renderTasks(tasksFilter, onDeleteTask, onToggleTask)

})