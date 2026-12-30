const list = document.querySelector('ul')
const input = document.querySelector('#task')
const storageKey = 'pocket-list.tasks'
let tasks = [
  { text: 'Pack charger', done: true },
  { text: 'Fill water bottle', done: false },
  { text: 'Download trail map', done: false },
]
try {
  const saved = JSON.parse(localStorage.getItem(storageKey))
  if (Array.isArray(saved) && saved.every(item =>
    typeof item?.text === 'string' && typeof item.done === 'boolean')) tasks = saved
} catch {
  // The example can still work in memory when the browser blocks storage.
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks))
    document.querySelector('#storage').textContent = 'Saved in this browser.'
  } catch {
    document.querySelector('#storage').textContent = 'Storage unavailable. Changes last until this page closes.'
  }
  const count = tasks.filter(task => task.done).length
  document.querySelector('#progress').textContent = count + ' of ' + tasks.length + ' done'
}

function addRow(task) {
  const row = document.createElement('li')
  const label = document.createElement('label')
  const check = document.createElement('input')
  check.type = 'checkbox'
  check.checked = task.done
  check.addEventListener('change', () => {
    task.done = check.checked
    save()
  })
  const text = document.createElement('span')
  text.textContent = task.text
  const remove = document.createElement('button')
  remove.textContent = 'Delete'
  remove.setAttribute('aria-label', 'Delete ' + task.text)
  remove.addEventListener('click', () => {
    tasks = tasks.filter(item => item !== task)
    row.remove()
    save()
    input.focus()
  })
  label.append(check, text)
  row.append(label, remove)
  list.append(row)
}

document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault()
  const text = input.value.trim()
  if (!text) return
  const task = { text, done: false }
  tasks.push(task)
  addRow(task)
  input.value = ''
  save()
  input.focus()
})
tasks.forEach(addRow)
save()
