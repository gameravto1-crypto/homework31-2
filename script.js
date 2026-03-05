let charactersDiv = document.getElementById("characters");

function getCharacters(){

    fetch("https://rickandmortyapi.com/api/character")
        .then(function(response){
            return response.json();
        })
        .then(function(data){

            charactersDiv.innerHTML = "";

            for(let i = 0; i < data.results.length; i++){

                let character = data.results[i];
                character.image = undefined;

                let color = "black";

                if(character.status === "Alive"){
                    color = "green";
                }

                if(character.status === "Dead"){
                    color = "red";
                }

                charactersDiv.innerHTML +=
                    "<div class='card'>" +
                    "<img src='" + character.image + "'>" +
                    "<h3 style='color:" + color + "'>" + character.name + "</h3>" +
                    "<p>Status: " + character.status + "</p>" +
                    "<p>Species: " + character.species + "</p>" +
                    "</div>";
            }

        });
}

getCharacters();


function searchCharacter(){

    let name = document.getElementById("search").value;

    fetch("https://rickandmortyapi.com/api/character/?name=" + name)
        .then(function(response){
            return response.json();
        })
        .then(function(data){

            charactersDiv.innerHTML = "";

            for(let i = 0; i < data.results.length; i++){

                let character = data.results[i];

                let color = "black";

                if(character.status === "Alive"){
                    color = "green";
                }

                if(character.status === "Dead"){
                    color = "red";
                }

                charactersDiv.innerHTML +=
                    "<div class='card'>" +
                    "<img src='" + character.image + "'>" +
                    "<h3 style='color:" + color + "'>" + character.name + "</h3>" +
                    "<p>Status: " + character.status + "</p>" +
                    "<p>Species: " + character.species + "</p>" +
                    "</div>";
            }

        });

}