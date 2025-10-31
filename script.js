////about section

var theSkills = document.getElementsByClassName('skills');
var theContents = document.getElementsByClassName('contents');

function opentab(element, tabname) {
    for (let theSkill of theSkills) {
        theSkill.classList.remove('activeskills')
    }
    for (let theContent of theContents) {
        theContent.classList.remove('active-content')
    }
    element.classList.add('activeskills');
    document.getElementById(tabname).classList.add('active-content')
}
//form validation 

document.getElementById("formId").addEventListener("submit", function (event) {
    event.preventDefault();
    var theName = document.getElementById("Name").value.trim();
    var theEmail = document.getElementById("Email").value.trim();
    var theTextArea =document.querySelector("textarea").value.trim();

    var nameError = document.getElementById("nameError");
    var emailError = document.getElementById("emailError");

    nameError.textContent = "";
    emailError.textContent = "";

    var isValid = true;

    if (theName === "") {
        nameError.textContent = "*required field";
        isValid = false;
    }
    var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (theEmail === "") {
        emailError.textContent = "*required field";
        isValid = false;
    }
    else if (!emailPattern.test(theEmail)) {
        emailError.textContent = "invalid email";
        isValid = false;
    }
    if (!isValid) {
        return;
    }

    var data={
        name:theName,
        email:theEmail,
        number:"No Number",
        textarea:theTextArea
    }

    emailjs.send("service_kf5d8ow","template_qspc7fk",data)
    .then(function(res){
        showAlert();
        console.log("Done");
        document.getElementById("formId").reset();
    },function(error){
        alert("Oops! something went wrong")
        console.log(error);
        
    });
});

//hamburger

var sidemenu = document.getElementById("sidemenu");

function showmenu() {
    sidemenu.style.left = "0";
}
function closemenu() {
    sidemenu.style.left = "100%";
}
//alert box

function showAlert() {
  Swal.fire({
      title: "Thankyou .I'll contact you soon",
  width:450,
  padding: "3em",
  color: "#fff",
  background:"#5f1a9bff" ,
  padding:'.5em',
  position:'top',
  customClass:"pop-up"
});
}

