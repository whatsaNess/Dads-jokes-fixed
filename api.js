// var
const jokesURL = "https://v2.jokeapi.dev/joke/Any?type=single";
let btn = document.getElementById("btn");
let content = document.querySelector(".jokes");

let getJokes = () => {
  fetch(jokesURL)
    .then((data) => data.json())
    .then((item) => {
      console.log(item);
      content.innerText = item.joke;
    });
};
btn.onmouseup = function () {
  try {
    getJokes();
  } catch (e) {
    console.log(console.error(e));
  }
};
