
let search = document.querySelector(".search");
let result = document.querySelector(".result");
let btn = document.querySelector(".btn");

// async function dictionary (word) {
// const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
// const data = await fetch(url) ;
// const data1 = await data.json();
// console.log(data1);
// result.innerHTML = `${data1[0].meaning[0].definitions[0].definition}`
// }


async function dictionary(word) {
    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    
        const data = await fetch(url);
        const data1 = await data.json();
        console.log(data1);

        // result.innerHTML = `${data1[0].meanings[0].definitions[0].definition}`;

        if (data1 && data1[0] && data1[0].meanings && data1[0].meanings[0] && data1[0].meanings[0].definitions && data1[0].meanings[0].definitions[0]) {
            result.innerHTML =
             `<h2>${data1[0].meanings[0].definitions[0].definition}</h2>
             <h2>${data1[0].meanings[0].definitions[1].definition}</h2>
             <h2>${data1[0].meanings[0].definitions[2].definition}</h2>
             <h2>${data1[0].meanings[0].definitions[3].definition}</h2>
            
             <h3>${data1[0].meanings[0].synonyms}</h3>
             <h3>${data1[0].meanings[0].antonyms}</h3>
            <p>${data1[0].meanings[0].partOfSpeech}</p>
            <p>${data1[0].phonetic}</p>`;
        } else {
            result.innerHTML = "Definition not found.";
        }
    
}

btn.addEventListener("click",()=>{
    let word = search.value ;
    if(word){
        dictionary(word);
    }
})

