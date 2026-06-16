const cl = console.log;
const inputform = document.getElementById('inputform')
const title = document.getElementById('title')
const userId = document.getElementById('userId')
const task = document.getElementById('task')
const Submit = document.getElementById('Submit')
const Update = document.getElementById('Update')
const todocontainer = document.getElementById('todocontainer')
const spinner = document.getElementById('spinner')


let todoArr =[]

let Base_url = `https://jsonplaceholder.typicode.com`




function snackbar(msg,icon){
    swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}

function gettodo(){
    spinner.classList.remove('d-none')

    let Post_url = `${Base_url}/todos`

    let xhr = new XMLHttpRequest()

    xhr.open('GET',Post_url)

    xhr.send(null)

    xhr.onload = function (){
        if(xhr.status >= 200 && xhr.status <=299){
            todoArr = JSON.parse(xhr.response)

            createtodolist(todoArr.reverse())
           
        }

        spinner.classList.add('d-none')

    }


}

gettodo()

function completeIcon(status){
    if(status.toString() == 'true'){
        return `<i type='button' class="fa-solid fa-square-check fa-2x text-success" onclick='OnIconChange(this)'></i>`;
    }else{
        return `<i type='button' class="fa-solid fa-square-xmark fa-2x text-danger" onclick='OnIconChange(this)'></i>`
    }
}



function OnIconChange(ele){
    if(ele.className.includes('fa-square-check')){
        ele.classList.replace('fa-square-check','fa-square-xmark')
        ele.classList.replace('text-success','text-danger')

    }else{
        ele.classList.replace('fa-square-xmark','fa-square-check')
        ele.classList.replace('text-danger','text-success')


    } 
}


function createtodolist(arr){
    let result =``

    arr.forEach(((ele,i) =>{
        result+=`<tr id='${ele.id}'>
					<td>${todoArr.length - i}</td>
					<td>${ele.userId}</td>
					<td>${ele.title}</td>
					<td>${completeIcon(ele.completed)}</td>
					<td><i type='button' class="fa-regular fa-pen-to-square fa-2x text-primary" onclick='OnEdit(this)'></i></td>
					<td><i type='button' class="fa-solid fa-trash fa-2x text-danger" onclick='Onremove(this)' ></i></td>
				</tr>`
    }))

    todocontainer.innerHTML = result
}


function onsubmit(ele){
    spinner.classList.remove('d-none')

    ele.preventDefault()

    let newtodo ={
        userId : userId.value,
        title : title.value,
        completed : task.value
    }
    
    todoArr.unshift(newtodo)

    let Post_url =`${Base_url}/todos`

    let xhr = new XMLHttpRequest()
    
    xhr.open('POST',Post_url)

    xhr.send(JSON.stringify(newtodo))

    xhr.onload = function (){
        if(xhr.status >=200 && xhr.status <= 299){
            let res= JSON.parse(xhr.response)

            createnewtodo(newtodo,res)
           
        }

        spinner.classList.add('d-none')

    }


}



function createnewtodo(newtodo,res){

    let tr =document.createElement('tr')
    tr.id = res.id

    tr.innerHTML =`<td>${todoArr.length}</td>
					<td>${newtodo.userId}</td>
					<td>${newtodo.title}</td>
					<td>${completeIcon(newtodo.completed)}</td>
					<td><i type='button' class="fa-regular fa-pen-to-square fa-2x text-primary" onclick='OnEdit(this)'></i></td>
					<td><i type='button' class="fa-solid fa-trash fa-2x text-danger" onclick='Onremove(this)' ></i></td>
				`

    todocontainer.prepend(tr)

    inputform.reset()

    snackbar(`The TODO Item id ${res.id} is Updated Successfully!!!`,'success')
}


function OnEdit(ele){
    spinner.classList.remove('d-none')

    let editId = ele.closest('tr').id

    localStorage.setItem('EditId',editId)

    let edit_url = `${Base_url}/todos/${editId}`

    let xhr = new XMLHttpRequest()

    xhr.open('GET',edit_url)

    xhr.send(null)

    xhr.onload = function (){
        if(xhr.status >=200 && xhr.status <= 299){
            let editObj = JSON.parse(xhr.response)

            title.value = editObj.title
            userId.value = editObj.userId
            task.value = editObj.completed

            Submit.classList.add('d-none')
            Update.classList.remove('d-none')



            inputform.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });


        }
    spinner.classList.add('d-none')

    }



}


function onupdate(){
    spinner.classList.remove('d-none')

    let updateId = localStorage.getItem('EditId')

    let updateObj ={
        userId : userId.value,
        title : title.value,
        completed : task.value,
        id : updateId
    }

    let PUT_Url = `${Base_url}/todos/${updateId}`

    let xhr = new XMLHttpRequest()

    xhr.open('PUT',PUT_Url)

    xhr.send(JSON.stringify(updateObj))

    xhr.onload = function (){
        if(xhr.status >= 200 && xhr.status <= 299){

            let tr = document.getElementById(updateId).children

            tr[1].innerText = updateObj.userId
            tr[2].innerText = updateObj.title
            tr[3].innerHTML = `${completeIcon(updateObj.completed)}`

            inputform.reset()

            Submit.classList.remove('d-none')
            Update.classList.add('d-none')

         snackbar(`The TODO Item id ${updateId} is Updated Successfully!!!`,'success')
            
            let row = document.getElementById(updateId)


            row.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

            row.classList.add('highlight');

            setTimeout(() => {
                row.classList.remove('highlight');
            }, 4000);

        }


     spinner.classList.add('d-none')

    }

    



}


function Onremove(ele){
    let removeId = ele.closest('tr').id


    Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            spinner.classList.remove('d-none')
                    
            let removeUrl = `${Base_url}/todos/${removeId}`

            let xhr = new XMLHttpRequest()

            xhr.open('DELETE',removeUrl)

            xhr.send(null)

            xhr.onload = function (){
                if(xhr.status >= 200 && xhr.status <= 299){

                    ele.closest('tr').remove()
                snackbar(`The TODO Item id ${removeId} is Updated Successfully!!!`,'success')
                    
                }
                spinner.classList.add('d-none')

            }

            spinner.classList.add('d-none')


        }
    });

}





inputform.addEventListener('submit',onsubmit)
Update.addEventListener('click',onupdate)