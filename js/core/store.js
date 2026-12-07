export class Store{
    constructor(nom){
        this.cle="tf_"+nom;
    }
    #lire(){
        const donnee=localStorage.getItem(this.cle);
        if(!donnee){
            return [];
        }
        return JSON.parse(donnee);
    }
    #ecrire(liste){
       localStorage.setItem(this.cle,JSON.stringify(liste));
    }
    getAll(){
        return this.#lire();
    }
    getById(id){
     const liste=this.#lire();
     return liste.find((e)=>e.id==id)||null;
    }
    add(element) {
      const liste = this.#lire();
      const nouveau = { ...element, id: Math.max(0, ...liste.map(e => e.id)) + 1 };
        liste.push(nouveau);
        this.#ecrire(liste);
      return nouveau;
}
    update(id, changements){
       const liste=this.#lire();
       const pos=liste.findIndex((e)=>e.id==id);
       if(pos==-1){
        return null;
       }
       liste[pos]={...liste[pos],...changements,id:liste[pos].id};
       this.#ecrire(liste);
       return liste[pos];
    }
    delete(id){
        let liste=this.#lire();
        liste=liste.filter((e)=>e.id!=id);
        this.#ecrire(liste);
        return liste;
    }
    static async init(){
        if(localStorage.getItem("tf_init")){
            return;
        }
        try{
            const reponse=await fetch("data/seed.json");
            if(!reponse.ok){
                throw new Error(`Erreur HTTP ${reponse.status}`);
            }
            const data= await reponse.json();
            Object.entries(data).forEach(([nom,liste])=>localStorage.setItem("tf_"+nom,JSON.stringify(liste)));
           localStorage.setItem("tf_init","1");
        }catch(erreur){
                console.error('Chargement impossible :', erreur.message);
        }
    }
}
