

const contactName = document.getElementById("contactName");
const contactPhone = document.getElementById("contactPhone");
const contactEmail = document.getElementById("contactEmail");
const contactAddress = document.getElementById("contactAddress");

const nameError = document.getElementById("nameError");
const phoneError = document.getElementById("phoneError");
const emailError = document.getElementById("emailError");
const addressError = document.getElementById("addressError");






document.getElementById("addContactBtn").addEventListener("click",function() {
  var kan = new bootstrap.Modal(document.getElementById("addContactModal")); 
  kan.show();
})



var contacts = JSON.parse(localStorage.getItem("mycontacts")) || [];



function renderContacts() {
  var container =document.getElementById("contactContainer");
  container.innerHTML ="" ;

  contacts.forEach(mycontact => {
    container.innerHTML += `    
    <div class="col-md-6">
    <div class="card jakl mt-3  contact-card " >
  <div class="card-body   ">
    <div class="box  p-1 rounded-4 d-flex align-items-center justify-content-between">
<div class="dan an avb rounded-3 d-flex align-items-center justify-content-center me-3 position-relative"><span class="text-white fw-bold">${mycontact.name
      .charAt(0)
      .toUpperCase()}</span>
${
  mycontact.favourite
    ? `
    <span class="fav-star">
      <i class="fa-solid fa-star"></i>
    </span>
  `
    : ""
}

  ${
    mycontact.emergency
      ? `
    <span class="fav-star mk">
      <i class="fa-solid fa-heart-pulse"></i>
    </span>
  `
      : ""
  }
</div>
        <div class="flex-grow-1">
          <h6 class="mb-0 fw-medium">${mycontact.name}</h6>
          <span class="text-body-tertiary fw-medium kasj dva"><span class="asgh p-1 rounded-2 me-1"><i class="fa-solid fa-phone"></i></span> ${
            mycontact.phone
          } </span>
          </div>
          
      </div>
    <p class="text-body-tertiary fw-medium kasj dva pt-2"><span class="asmn p-1 rounded-2 me-2"><i class="fa-solid fa-envelope"></i></span>${
      mycontact.email
    } </p>
    <p class="text-body-tertiary fw-medium kasj dva"><span class="asmn asd p-1 rounded-2 me-2"><i class="fa-solid fa-location-dot"></i></span>  ${
      mycontact.address
    } </p>
    <p class="satsb fw-medium"><span class="text-primary asdsa rounded-2 me-2 p-1">${
      mycontact.group
    }</span><span class="p-1  assda text-danger rounded-2"><i class="fa-solid fa-heart-pulse"></i> Emergency</span></p>
  </div>
  <div class="card-footer hasbsd rounded-bottom-4 d-flex justify-content-between align-items-center ">
<div>
  <span class="asmn asd p-1 rounded-2 me-2"><a href="https://www.google.com/"> <i class="fa-solid fa-phone"></i></a> </span>
    <span class="asmn mans p-1 rounded-2"><i class="fa-solid fa-envelope"></i></span>
</div>
    <div>
    <button class="asmn masnh p-1 rounded-2 me-2" onclick="toggleFavorite(${
      mycontact.id
    })"><i class="fa-solid fa-star ${
      mycontact.favourite ? "text-warning" : ""
    }"></i></button>
    <button class="asmn mansg p-1 rounded-2 me-2" onclick="toggleEmergency(${
      mycontact.id
    })"><i class="fa-solid fa-heart-pulse ${
      mycontact.emergency ? "text-danger" : ""
    }"></i></button>
    <button class="asmn mansk p-1 rounded-2 me-2" onclick="openEditModal(${
      mycontact.id
    })"><i class="fa-solid fa-pen"></i></button>
    <button class="asmn mansk ad p-1 rounded-2 me-2"  onclick="deleteContact(${
      mycontact.id
    })"><i class="fa-solid fa-trash"></i></button>
    </div>

        </div>
      </div>
</div>

    `;
      
  });
  updateCounters()
  renderSidebar()
}


  
  

function saveContacts() {
  localStorage.setItem("mycontacts",JSON.stringify(contacts))
}

function createContact() {
  return{
    id: Date.now (),
    name:document.getElementById("contactName").value.trim(),
    phone:document.getElementById("contactPhone").value.trim(),
    email:document.getElementById("contactEmail").value.trim(),
    address:document.getElementById("contactAddress").value.trim(),
    group:document.querySelector("select").value,
    notes:document.getElementById("exampleFormControlTextarea1").value.trim(),
    favourite:document.getElementById("contactFavorite").checked,
    emergency:document.getElementById("contactEmergency").checked
  };
}


function addContact(mycontact) {
  contacts.push(mycontact)
  saveContacts()
  renderContacts()
  
}






document.getElementById("saveContact").addEventListener("click",function () {
  const isValid =
    validateName() &&
    validatePhone() &&
    validateEmail() &&
    validateAddress() 

  if (!isValid) return;
  
  if (editingId===null) {
    var newContact=createContact();
    contacts.push(newContact)
  } else {
    var index=contacts.findIndex(c => c.id === editingId);
    contacts[index]={
      id:editingId ,...createContact()
    };
    editingId=null
  }
  saveContacts();
  renderContacts();
  clearForm();
        Swal.fire({
  title: "Good job!",
  text: "You clicked the button!",
  icon: "success"
})
  bootstrap.Modal
    .getInstance(document.getElementById("addContactModal"))
    .hide();

});
  


function deleteContact(id) {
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
    contacts =contacts.filter(contact =>contact.id !==id);
    saveContacts()
  renderContacts()
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});
}


var editingId=null

function openEditModal(id) {
  editingId=id ;
  var contact =contacts.find(c=> c.id ===id);

  document.getElementById("contactName").value =contact.name ;
  document.getElementById("contactPhone").value = contact.phone;
  document.getElementById("contactEmail").value = contact.email;
  document.getElementById("contactAddress").value = contact.address;
  document.querySelector("select").value = contact.group;
  document.getElementById("exampleFormControlTextarea1").value = contact.notes;
  document.getElementById("contactFavorite").checked = contact.favourite;
  document.getElementById("contactEmergency").checked = contact.emergency;

  var modal =new bootstrap.Modal(
    document.getElementById("addContactModal")
  );
  modal.show();
}

function updateCounters() {
  document.getElementById("Totalcount").innerText =contacts .length;

  var favs =contacts.filter(c=> c.favourite ===true);
  document.getElementById("favCount").innerText =favs.length;
  
  var emerge =contacts.filter(c=> c.emergency ===true);
  document.getElementById("emergencyCount").innerText =emerge.length;
}


function toggleFavorite(id) {
  const index = contacts.findIndex(c => c.id === id);
  if(index !== -1){
    contacts[index].favourite = !contacts[index].favourite;
    saveContacts();
    renderContacts();
  }
}

function toggleEmergency(id) {
  const index = contacts.findIndex(c => c.id === id);
  if(index !== -1){
    contacts[index].emergency = !contacts[index].emergency;
    saveContacts();
    renderContacts();
  }
}

function renderSidebar() {
  // Favorites
  const favContainer = document.querySelector("#favoritesSidebar .card-body");
  const favs = contacts.filter(c => c.favourite);
  if (favs.length === 0) {
    favContainer.innerHTML = `
      <figure class="text-center">
        <figcaption class="mt-4 text-body-tertiary">No favorites yet</figcaption>
      </figure>
    `;
  } else {

favContainer.innerHTML = favs.map(c => `
  <div class="box  bg-body-secondary p-3 rounded-4 d-flex align-items-center justify-content-between mb-2">
    <div class="d-flex align-items-center">
      <div class="dan ad rounded-3 d-flex align-items-center justify-content-center me-3">
        <span class="text-white fw-bold">${c.name.charAt(0).toUpperCase()}</span>
      </div>
      <div>
        <span class="fw-bold ">${c.name}</span> <br>
        <span class="text-body-tertiary">${c.phone}</span>
      </div>
    </div>
    <button class="asmn asd p-1 rounded-2 me-2"><a href="https://www.google.com/"> <i class="fa-solid fa-phone  text-success"></i></a></button>
  </div>
`).join("");
  }

  // Emergency
  const emerContainer = document.querySelector("#emergencySidebar .card-body");
  const emers = contacts.filter(c => c.emergency);
  if (emers.length === 0) {
    emerContainer.innerHTML = `
      <figure class="text-center">
        <figcaption class="mt-4 text-body-tertiary">No emergency contacts</figcaption>
      </figure>
    `;
  } else {
    emerContainer.innerHTML = emers.map(c => `
      <div class="box   bg-body-secondary p-3 rounded-4 d-flex align-items-center justify-content-between mb-2">
      
    <div class="d-flex align-items-center">
      <div class="dan ad rounded-3 d-flex align-items-center justify-content-center me-3">
        <span class="text-white fw-bold">${c.name.charAt(0).toUpperCase()}</span>
      </div>
      <div>
        <span class="fw-bold me-5">${c.name}</span> <br>
        <span class="text-body-tertiary">${c.phone}</span>
      </div>
    </div>
    <button class="asmn asd bg-danger-subtle p-1 rounded-2 me-2"><a href="https://www.google.com/"> <i class="fa-solid text-danger fa-phone"></i></a></button>
  </div>
`).join("");  
  }
}


document.getElementById("searchInput").addEventListener("input", function() {
  const query = this.value.toLowerCase();
  const cards = document.querySelectorAll(".contact-card");

  cards.forEach(card => {
    const name = card.querySelector("h6.fw-medium").innerText.toLowerCase();
    const phone = card.querySelector(".kasj.dva").innerText.toLowerCase();
    // نص البريد بعد الـspan
    const emailNode = card.querySelector("p.kasj.dva");
    const email = emailNode ? emailNode.childNodes[1].textContent.trim().toLowerCase() : "";

    if (name.includes(query) || phone.includes(query) || email.includes(query)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});


function clearForm() {
  document.getElementById("contactName").value = "";
  document.getElementById("contactPhone").value = "";
  document.getElementById("contactEmail").value = "";
  document.getElementById("contactAddress").value = "";
  document.querySelector("select").value = "";
  document.getElementById("exampleFormControlTextarea1").value = "";
  document.getElementById("contactFavorite").checked = false;
  document.getElementById("contactEmergency").checked = false;
}



function validateName() {
  const input = contactName;
  const error = nameError;
  const regex = /^[A-Za-z\s]{2,15}$/;

  return handleValidation(regex.test(input.value.trim()), input, error);
}


function validatePhone() {
  const regex = /^01[0-9]{9}$/;
  return handleValidation(regex.test(contactPhone.value.trim()), contactPhone, phoneError);
}

function validateEmail() {
  const regex = /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/;
  return handleValidation(regex.test(contactEmail.value.trim()), contactEmail, emailError);
}

function validateAddress() {
  return handleValidation(
    contactAddress.value.trim().length >= 5,
    contactAddress,
    addressError
  );
}



function handleValidation(isValid, input, error) {
  if (isValid) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    error.classList.add("d-none");
    return true;
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    error.classList.remove("d-none");
    return false;
  }
}
renderSidebar()


document.addEventListener("DOMContentLoaded", function () {
  renderContacts();
});



document.getElementById("saveContactmis").addEventListener("click", function () {
  clearForm();          
  editingId = null;    

  bootstrap.Modal
    .getInstance(document.getElementById("addContactModal"))
    .hide();            
});

