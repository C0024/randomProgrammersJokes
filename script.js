const jokeTemplates = [
  "Why did the programmer {action}? Because {reason}.",
  "A programmer tried to {action}, but {reason}.",
  "Why do programmers always {action}? Because {reason}.",
  "The code failed when the programmer tried to {action} — {reason}.",
  "Programmers hate when they {action} because {reason}."
];

const actions = [
  "fix a bug",
  "write clean code",
  "deploy on Friday",
  "use recursion",
  "debug at midnight",
  "optimize the loop",
  "rename variables",
  "push to production",
  "skip documentation",
  "trust the compiler"
];

const reasons = [
  "it worked on localhost",
  "the bug became a feature",
  "the stack overflowed",
  "the cache wasn’t cleared",
  "JavaScript said undefined",
  "the semicolon was missing",
  "the API returned 500",
  "CORS blocked it",
  "the test passed accidentally",
  "the code was legacy"
];


const jokes = [];
for (let i = 0; i < 10; i++) {
  const template = jokeTemplates[i % jokeTemplates.length];
  const action = actions[i % actions.length];
  const reason = reasons[i % reasons.length];
  jokes.push(template.replace("{action}", action).replace("{reason}", reason));
}

const div = document.querySelector("#jokeList");

function getJokes() {
  div.innerHTML = "";
  for (let i = 0; i < 10; i++) {
    const randomIndex = Math.floor(Math.random() * jokes.length);
    const joke = `<li class="list-group-item">${jokes[randomIndex]}</li>`;
    div.innerHTML += joke;
  }
}

const jokebtn = document.querySelector("#jokeBtn");
jokebtn.addEventListener("click", getJokes);

getJokes();
