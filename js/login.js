import { Auth } from "./core/auth.js";
if(Auth.getUser()){
    window.location.replace("app.html");
}else{
    const form=document.querySelector('#form-login');
    const email=document.querySelector('#email');
    const pass=document.querySelector('#password');
    const erreur=document.querySelector('#erreur-login');
    form.addEventListener('submit',(e)=>{
       e.preventDefault();
       erreur.classList.add("d-none");
       const emailv=email.value.trim();
        const passv=pass.value;
       let valide=true;
       if(!emailv){
           email.classList.add("is-invalid");
           email.nextElementSibling.textContent = "L'email est obligatoire";
           valide=false;
       }else if(!email.checkValidity()){
         email.classList.add("is-invalid");
         email.classList.remove("is-valid");
           email.nextElementSibling.textContent = "Format d'email invalide";
           valide=false;
       } else{
        email.classList.remove("is-invalid");
        email.classList.add("is-valid");
       }
       if (!passv){
           pass.classList.add("is-invalid");
           pass.classList.remove("is-valid");
           pass.nextElementSibling.textContent ="Le mot de passe est obligatoire";
           valide=false;
       }else{
        pass.classList.remove("is-invalid");
        pass.classList.add("is-valid");
       }
       if(valide){
       if( Auth.login(emailv,passv)){
        window.location.replace("app.html");
       }else{
        erreur.classList.remove("d-none");
        erreur.textContent="Email ou mot de passe incorrect";
       }
       }
    });
}