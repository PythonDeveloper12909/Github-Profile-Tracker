const inp = document.getElementById("inp");
const btn = document.getElementById("btn");
const name = document.getElementById("name");
const bio = document.getElementById("bio");
const repo = document.getElementById("repos");
function getdata() {
  if (inp.value === "") {
    name.textContent = "Name: ";
    bio.textContent = "Bio: ";
    repo.textContent = "Public Repositories: ";
    return;
  }

  const data = fetch(
    `https://api.github.com/users/${inp.value.toLocaleLowerCase()}`,
  )
    .then((res) => {
      if (res.status === 403) {
        name.textContent = "API rate limit exceeded!";
        bio.textContent = "";
        repo.textContent = "";
        return null;
      }
      return res.json();
    })
    .then((e) => {
      if (!e) return;
      if (e.bio !== null) {
        name.textContent = `Name: ${e.login}`;
        bio.textContent = `Bio: ${e.bio}`;
        repo.textContent = `Public Repositories: ${e.public_repos}`;
      } else {
        name.textContent = "Profile not found!";
        bio.textContent = "Bio: ";
        repo.textContent = "Public Repositories: ";
      }
    })
    .catch(
      (err) => (
        (name.textContent = err),
        (bio.textContent = "Bio: "),
        (repo.textContent = "Public Repositories: ")
      ),
    );
}
btn.addEventListener("click", getdata);
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    getdata();
  }
});
