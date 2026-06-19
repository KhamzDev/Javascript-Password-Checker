
const pInput = document.getElementById('pInput');
const message = document.getElementById('message');
const strenght = document.getElementById('strenght');
const visBtn = document.getElementById('eye');

pInput.addEventListener('input', () => {
    let password = pInput.value.trim();

    if(password.length > 0){
        message.style.display = "block";
    }
    else{
        message.style.display = "none";
    }
    if(password.length < 4){
        strenght.innerHTML = "weak ";
        pInput.style.borderColor = "red";
        strenght.style.color = "red";
        return;
    }
    else if(password.length >= 4 && password.length < 8){
        strenght.innerHTML = "medium";
        pInput.style.borderColor = "orange";
        strenght.style.color = "orange";
        return;
    }
    else if(password.length >= 8){
        strenght.innerHTML = "strong";
        pInput.style.borderColor = "lightgreen";
        strenght.style.color = "lightgreen";
        return;
    }
})

visBtn.addEventListener('click', () => {
    if(pInput.type === "password"){
        pInput.type = "text";
        visBtn.innerHTML = "🙈";
    }
    else{
        pInput.type = "password";
        visBtn.innerHTML = "👁️";
    }
})