export class Auth{
       static #users = [
        { email: "admin@app.com", password: "admin123",
          nom: "Administrateur", role: "admin" },

        { email: "user@app.com", password: "user123",
          nom: "Utilisateur", role: "user" }
    ];
   
   
static login(email, password) {

    const user = this.#users.find(
        u => u.email === email.trim().toLowerCase()  && u.password === password
    );
    if (!user) {
        return false;
    }
    const { password:mdp, ...session } = user;
    localStorage.setItem("session",JSON.stringify(session));
    return true;
}

static logout(){
    localStorage.removeItem("session");
}

static getUser(){
   const user=localStorage.getItem("session");
   return JSON.parse(user);
}
static isAdmin(){
    const user = this.getUser();
    return user !== null && user.role === "admin";
}

}