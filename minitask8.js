const movie = {
  id: 1,
  title: "SM no way home",
  image: "spiderman",
  genre: ["action", "drama", "science fiction"],
  cast: {
    "Tobbey_MG": "Peter Parker Universe 1",
    "Andrew_GF": "Peter Parker Universe 2",
    "Tom_Holland": "Peter Parker Universe 3",
  },
  getDescription() {
    return `
    Judul : ${this.title}
    Gambar : ${this.image}
    Genre : ${this.genre}`;
  },
  getCast() {
    let listCast =  Object.keys(movie.cast)
    let [Tobbey_MG, Andrew_GF, Tom_Holland] = listCast;
    console.log(
        `Cast List :
        1. ${Tobbey_MG}
        2. ${Andrew_GF}
        3. ${Tom_Holland}`);
  },
  setTitle(newTitle){
    this.title = newTitle;
  },
  setImage(newImage){
    this.image = newImage;
  }
};

const description = movie.getDescription();
console.log(description);

const cast = movie.getCast();

movie.setTitle("Spiderman V");
console.log(`New Title : ${movie.title}`);

movie.setImage("Updated Image");
console.log(`New Image : ${movie.image}`);

