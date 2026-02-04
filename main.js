const movieForm = document.querySelector("#form");
const movieInput = document.querySelector("#input");
const movieSelect = document.querySelector("#select");
const movieOta = document.querySelector("#movieWrapper");

function renderMovie(kino){
    movieOta.innerHTML = "";
    if(kino.length === 0){
        movieOta.innerHTML = `<p class="text-red-700">Bunday film topilmadi</p>`
        return;
    }else{
            kino.slice(0,40).forEach(objectlar => {
        const newitem = document.createElement("li");
        newitem.className = "w-[400px] bg-[#333333] text-center rounded flex flex-col items-center p-[20px] gap-[20px]"
        newitem.innerHTML = 
        `

        <img class="w-[400px] h-[250px]" src="${objectlar.ImageURL}" alt="${objectlar.Title}">
        <h2 class="text-[#fff] font-bold text-[19px]">${objectlar.Title}</h2>
        <div class="text-[#fff]">

           <span>${objectlar.imdb_rating}</span> ||
           <span>${objectlar.movie_year}</span>  ||
           <span>${objectlar.runtime}</span>

        </div>
        <p class="text-[#fff]">${objectlar.Categories}</p>
        <button class="bg-[#5CB85C] text-[#fff] rounded px-[20px] py-[10px]">More info</button>

        `

        movieOta.appendChild(newitem);
        
    });
    }
}
  renderMovie(movies);

  // ./images/deadpool.png


movieForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputQiymati = movieInput.value.toLowerCase().trim();

  const filteredMovies = movies.filter(movie =>
    movie.Title &&
    typeof movie.Title === "string" &&
    movie.Title.toLowerCase().includes(inputQiymati)
  );

  renderMovie(filteredMovies);
});





movieSelect.addEventListener("change", (e) => {
  const selectedSort = e.target.value;

  const validMovies = movies.filter(
    movie => movie.Title && typeof movie.Title === "string"
  );

  if (selectedSort === "A-Z") {
    const sortedMovies = [...validMovies].sort((a, b) =>
      a.Title.localeCompare(b.Title)
    );
    renderMovie(sortedMovies);

  } else if (selectedSort === "Z-A") {
    const sortedMovies = [...validMovies].sort((a, b) =>
      b.Title.localeCompare(a.Title)
    );
    renderMovie(sortedMovies);
  }
});
