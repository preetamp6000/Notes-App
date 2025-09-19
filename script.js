const notesContainer = document.querySelector('.notes-container')
const createBtn = document.querySelector('.btn')

function showNotes() {
  notesContainer.innerHTML = localStorage.getItem('notes') || ''
  attachEvents()
}

function updateStorage() {
  localStorage.setItem('notes', notesContainer.innerHTML)
}

function attachEvents() {
  const notes = notesContainer.querySelectorAll('.input-box')
  notes.forEach(note => {
    note.setAttribute('contenteditable', 'true')

    note.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        document.execCommand('insertLineBreak')
        e.preventDefault()
        updateStorage()
      }
    })

    note.addEventListener('input', updateStorage)

    const del = note.querySelector('img')
    if (del) {
      del.addEventListener('click', () => {
        note.remove()
        updateStorage()
      })
    }
  })
}

function placeCaretAtEnd(el) {
  el.focus()
  const range = document.createRange()
  range.selectNodeContents(el)
  range.collapse(false)
  const sel = window.getSelection()
  sel.removeAllRanges()
  sel.addRange(range)
}

createBtn.addEventListener('click', () => {
  const note = document.createElement('div')
  note.className = 'input-box'
  const img = document.createElement('img')
  img.src = 'images/delete.png'
  img.alt = 'delete'
  note.appendChild(img)
  notesContainer.appendChild(note)
  placeCaretAtEnd(note)
  updateStorage()
  attachEvents()
})

showNotes()
