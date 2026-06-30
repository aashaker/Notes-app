let notes = [];
const savednotes = localStorage.getItem("notes");
if (savednotes) {
  notes = JSON.parse(localStorage.getItem("notes"));
}

let editingIndex = -1;
renderNotes();
NewButton.onclick = () => {
  // opening a new note -> clear edit state
  editingIndex = -1;
  noteinput.value = "";
  PopupParent.style.display = "flex";
  let quote = Math.floor(Math.random() * 10);

  if (quote == 1) {
    noteinput.placeholder = "I love birds";
  } else if (quote == 2) {
    noteinput.placeholder = "do something fun";
  } else if (quote == 3) {
    noteinput.placeholder = "I have to go pray";
  } else if (quote == 4) {
    noteinput.placeholder = "Feed the bird";
  } else if (quote == 5) {
    noteinput.placeholder = "Annoy my friend";
  } else if (quote == 6) {
    noteinput.placeholder = "tell people i love them";
  } else if (quote == 7) {
    noteinput.placeholder = "Enjoy life";
  } else if (quote == 8) {
    noteinput.placeholder = "watch a show";
  } else if (quote == 9) {
    noteinput.placeholder = "Learn a skill";
  } else {
    noteinput.placeholder = "i need to go study";
  }
  istodo.checked = false;
  popupText.innerHTML = "Create a new note";
};
btnclose.onclick = () => {
  PopupParent.style.display = "none";
  noteinput.value = "";
};
newsubmit.onclick = () => {
  submit();
};

function renderNotes() {
  notesht.innerHTML = "";
  for (let i = 0; i < notes.length; i++) {
    if (notes[i].slice(0, 1) == "~") {
      if (notes[i].slice(0, 2) == "~~") {
        notesht.innerHTML += `<div class="note" id="note${i}"><div class='checkboxparent'><input type='checkbox' id='checkbox${i}' onclick='Checked(${i})' checked></div>    <div class="notetxt"><p>${notes[i].slice(2)}</p></div>
        
        <div class="notedel"><svg class="noteedit" onclick="editNote(${i})" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
</svg>
           <svg class="notedelbtn" onclick="deleteNote(${i})" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg></div>
        </div>`;
        document.getElementById(`note${i}`).style.color = "#384a2f";
        document.getElementById(`note${i}`).querySelector("p").style.color =
          "#384a2f50";
        document.getElementById(`note${i}`).style.textDecoration =
          "line-through";
      } else {
        notesht.innerHTML += `<div class="note" id="note${i}" ><div class='checkboxparent'><input type='checkbox' id='checkbox${i}' onclick='Checked(${i})'></div>    <div class="notetxt"><p>${notes[i].slice(1)}</p></div>
        
        <div class="notedel"><svg class="noteedit" onclick="editNote(${i})" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
</svg>
           <svg class="notedelbtn" onclick="deleteNote(${i})" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg></div>
        </div>`;
        document.getElementById(`note${i}`).querySelector("p").style.color =
          "#384a2f";
        document.getElementById(`note${i}`).style.textDecoration = "none";
      }
    } else {
      notesht.innerHTML += `<div class="note" id="note${i}"><div class='checkboxparent'></div><div class="notetxt"><p>${notes[i]}</p></div>
        
        <div class="notedel"><svg class="noteedit" onclick="editNote(${i})" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
</svg>
           <svg class="notedelbtn" onclick="deleteNote(${i})" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg></div>
        </div>`;
    }


  }


}



function Checked(i) {
  if (notes[i].slice(0, 2) == "~~") {
    notes[i] = notes[i].slice(1);
  } else {
    notes[i] = "~" + notes[i];
  }
  renderNotes();
  window.localStorage.setItem("notes", JSON.stringify(notes));
}

function submit() {
  if (istodo.checked == false) {
    const value = noteinput.value.trim();
    if (value !== "") {
      if (editingIndex >= 0) {
        notes[editingIndex] = value;
        editingIndex = -1;
      } else {
        notes.push(value);
      }
    }
    noteinput.value = "";
    window.localStorage.setItem("notes", JSON.stringify(notes));
    PopupParent.style.display = "none";
    renderNotes();
  } else if (istodo.checked == true) {
    const value = noteinput.value.trim();
    if (value !== "") {
      if (editingIndex >= 0) {
        notes[editingIndex] = `~${value}`;
        editingIndex = -1;
      } else {
        notes.push("~" + value);
      }
    }
    noteinput.value = "";
    window.localStorage.setItem("notes", JSON.stringify(notes));
    PopupParent.style.display = "none";
    renderNotes();
  }
}

function deleteNote(i) {
  notes.splice(i, 1);
  window.localStorage.setItem("notes", JSON.stringify(notes));
  renderNotes();
}

function editNote(i) {
  if (notes[i].slice(0, 1) != "~") {
    popupText.innerHTML = "Editing note";
    editingIndex = i;
    noteinput.value = notes[i];
    PopupParent.style.display = "flex";
    istodo.checked = false;
  } else if (notes[i].slice(0, 2) == "~~") {
    popupText.innerHTML = "Editing note";
    editingIndex = i;
    noteinput.value = notes[i].slice(2);
    PopupParent.style.display = "flex";
    istodo.checked = true;
  } else {
    popupText.innerHTML = "Editing note";
    editingIndex = i;
    noteinput.value = notes[i].slice(1);
    PopupParent.style.display = "flex";
    istodo.checked = true;
  }
}
