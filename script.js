let inputText = document.querySelector('.inputText')
let inputSubmit = document.querySelector('.inputSubmit')
let list = document.querySelector('.list')
let dayNight = document.querySelector('.dayNight')

    dayNight.addEventListener('click', (event)=>{
        event.preventDefault()
    document.body.style.backgroundColor = 'black';
    document.list.style.color = 'white';
    document.inputSubmit.style.borderColor = 'white'
    })

    dayNight.addEventListener('dblclick', (event)=>{
        event.preventDefault()
        document.body.style.backgroundColor = 'white'
    })


    inputSubmit.addEventListener('click', (event)=>{
    event.preventDefault()

    console.log(inputText.value);

    let li = document.createElement('li')
    li.classList.add('element')
    li.innerHTML = `
        <span>${inputText.value}</span>
    `
    list.appendChild(li)

   
    let editDeleteBox = document.createElement('div')
    editDeleteBox.classList.add('editDeleteBox')
    li.appendChild(editDeleteBox)

    let editBtn = document.createElement('button')
    editBtn.classList.add('edit')
    editBtn.innerText = '🖊'
    editDeleteBox.appendChild(editBtn)

    let deleteBtn = document.createElement('button')
    deleteBtn.classList.add('delete')
    deleteBtn.innerText = '🪣'
    editDeleteBox.appendChild(deleteBtn)


    deleteBtn.addEventListener('click', ()=>{
        li.remove()
    })
})


