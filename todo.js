// // const { createElement } = require("react");

// // const inputBox = document.getElementById('input-box')
// // const listContainer = document.getElementById(list-listContainer);

// // function addTask(){
// //  if(inputBox.value ===''){
// //   alert("you must write something!");
// //  }
// //  else{
// //   let li = document.createElement("li");
// //   li.innerHTML =inputBox.value;
// //   listContainer.appendChild(listContainer)
// //   let span = document.createElement("span")
// //   span.innerHTML ="\u00d7"
// //   li.appendChild(span);
// //  }
// //  inputBox.value ="";
// //  saveData();
// // }

// // listContainer.addEventListener('click' , function(e){
// //  if(e.target.tagName === "Li"){
// //   e.target.classList.toggle("checked");
// //   saveData();
// //  }
// //  else if(e.target.tagName === "SPAN"){
// //   e.target.parentElement.remove();
// //   saveData();
// //  }
// // }, false);

// // function saveData(){
// //  localStorage.setItem("data", listContainer.innerHTML);
// // }
// // function showTask(){
// //  listContainer.innerHTML = localStorage.getitem("data");
// //  showTask();
// // }


// // ...existing code...
// document.addEventListener('DOMContentLoaded', function () {
//     const inputBox = document.getElementById('input-box');
//     const listContainer = document.getElementById('list-container'); // ensure this id matches your HTML

//     function addTask() {
//         const value = (inputBox.value || '').trim();
//         if (value === '') {
//             alert('you must write something!');
//             return;
//         }

//         let li = document.createElement('li');
//         li.textContent = value;

//         let span = document.createElement('span');
//         span.textContent = '\u00d7';
//         li.appendChild(span);

//         listContainer.appendChild(li);
//         inputBox.value = '';
//         saveData();
//     }

//     listContainer.addEventListener('click', function (e) {
//         const target = e.target;
//         if (target.tagName === 'LI') {
//             target.classList.toggle('checked');
//             saveData();
//         } else if (target.tagName === 'SPAN') {
//             target.parentElement.remove();
//             saveData();
//         }
//     }, false);

//     function saveData() {
//         localStorage.setItem('data', listContainer.innerHTML);
//     }

//     function showTask() {
//         listContainer.innerHTML = localStorage.getItem('data') || '';
//     }

//     // If your HTML button uses onclick="addTask()", expose it:
//     window.addTask = addTask;

//     showTask();
// });
// // ...existing code...



// ...existing code...
document.addEventListener('DOMContentLoaded', function () {
    const inputBox = document.getElementById('todo-input'); // updated to match todo.html
    const listContainer = document.getElementById('list-container');

    function addTask() {
        const value = (inputBox.value || '').trim();
        if (value === '') {
            alert('you must write something!');
            return;
        }

        let li = document.createElement('li');
        li.textContent = value;

        let span = document.createElement('span');
        span.textContent = '\u00d7';
        li.appendChild(span);

        listContainer.appendChild(li);
        inputBox.value = '';
        saveData();
    }

    listContainer.addEventListener('click', function (e) {
        const target = e.target;

        // If clicked the remove button (span)
        if (target.tagName === 'SPAN') {
            target.parentElement.remove();
            saveData();
            return;
        }

        // Toggle checked state for the nearest li (handles clicks on text nodes)
        const li = target.closest && target.closest('li');
        if (li) {
            li.classList.toggle('checked');
            saveData();
        }
    }, false);

    function saveData() {
        localStorage.setItem('data', listContainer.innerHTML);
    }

    function showTask() {
        const data = localStorage.getItem('data');
        if (data) {
            listContainer.innerHTML = data;
        }
    }

    window.addTask = addTask;

    showTask();
});
// ...existing code...