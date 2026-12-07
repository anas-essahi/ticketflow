import { Auth } from "./core/auth.js";
import { Store } from "./core/store.js";
if(!Auth.getUser()){
  window.location.replace("index.html");
}else{
  await Store.init();
  const user=Auth.getUser();
  const n=document.querySelector('#nom-utilisateur');
  const button=document.querySelector('#btn-logout');
  n.textContent=user.nom;
  button.addEventListener('click',()=>{
        Auth.logout();
        window.location.replace("index.html");
  });
}

