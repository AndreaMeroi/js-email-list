console.log('js-email-list');


/* Descrizione

Attraverso l'apposita API di Boolean
https://flynn.boolean.careers/exercises/api/random/mail
generare 10 indirizzi email e stamparli in pagina all'interno di una lista.

Bonus

Abbellire con CSS o Bootstrap
Inserire un bottone che al click faccia il fetch altre 10 mail (sostituendo le altre)
*/


//PREPARATION 

//-generare un indirizzo email attraverso API Boolean > utilizzando Axios 

// creare variabile per conservare endpoint 

const api_url_endpoint = 'https://flynn.boolean.careers/exercises/api/random/mail'

// selezionare un nodo della dom 

const rndEmailEl = document.getElementById('singleEmail')

console.log(api_url_endpoint, rndEmailEl)

//fare la chiamata ajax utilizzando axios 
/*
axios.get(api_url_endpoint)

//gestire la risposta con then
.then(res =>{
console.log(res);
const singleEmail = res.data.response
console.log(singleEmail);

} )*/



//MOLTIPLICARE LA RICHIESTA 10 VOLTE 
//-ripetere l'operazione utilizzando ciclo FOR 


for (let i = 0; i < 10; i++) {

    axios.get(api_url_endpoint)

        .then(res => {
            const singleEmail = res.data.response
            console.log(singleEmail);
            document.writeln(singleEmail)
        })


}

// INSERIRE BOTTONE CHE AL CLICK FACCIA IL FETCH DI ALTRE 10 EMAIL (SOSTITUENDO LE ALTRE)

//-creare bottone
const button = document.getElementById('Refresh');
button.addEventListener('click', function (fetch) {


}


)



//-inserire evento nel bottone
//-eseguire fetch attraverso l'evento 

// ABBELLIRE CON CSS E BOOSTRAP






