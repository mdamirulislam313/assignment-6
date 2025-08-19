// Fetch load and show categories on html

// Create loadCategories
const loadCategories = () => {
  // fetch the data
  fetch("https://openapi.programming-hero.com/api/peddy/categories")
    .then((res) => res.json())
    .then((data) => displayCategories(data.categories))
    .catch((error) => console.log(error));
};
// Fetch and show all pets
const loadAllPets = () => {
  fetch("https://openapi.programming-hero.com/api/peddy/pets")
    .then((res) => res.json())
    .then((data) => displayAllPest(data.pets))
    .catch((error) => console.log(error));
};

// const cardDemo = {
//     "petId": 2,
//     "breed": "Siamese",
//     "category": "Cat",
//     "date_of_birth": "2022-09-05",
//     "price": 800,
//     "image": "https://i.ibb.co.com/3Wzz41D/pet-2.jpg",
//     "gender": "Female",
//     "pet_details": "This affectionate female Siamese cat is known for her vocal nature and love for attention. Born on September 5, 2022, she enjoys interactive play and snuggles. Fully vaccinated and priced at $800, she's the perfect fit for cat lovers who appreciate an intelligent, engaging, and sociable feline companion.",
//     "vaccinated_status": "Fully",
//     "pet_name": "Mia"
// }

// display show the all pets
const displayAllPest = (pest) => {
  const pestContainer = document.getElementById("pet-details");
  pest.forEach((pests) => {
    console.log(pests);
    const card = document.createElement("div");
    card.classList.add('card')
    card.innerHTML = `
        <figure>
    <img class="h-full w-full object-cover"
      src="${pests.image}"
      alt="Shoes" />
  </figure>
  <div class="px-0 py-2">
  <h2 class="font-bold text-[20px]">${pests.pet_name}</h2>
    <div class="flex flex-wrap gap-2">
    <img src="images/Frame(1).png"/>
    <p>Breed:</p>
    <p>${pests.breed}</p>
    </div>
    <div class="flex flex-wrap gap-2">
    <img src="images/Frame(2).png"/>
    <p>Birth:</p>
    <p>${pests.date_of_birth}</p>
    </div>
    <div class="flex flex-wrap gap-2">
    <img src="images/Frame(3).png"/>
    <p>Gender:</p>
    <p>${pests.gender}</p>
    </div>
    <div class="flex flex-wrap gap-2">
    <img src="images/Frame(4).png"/>
    <p>Price:</p>
    <p>${pests.price}</p>
    </div>
     <div class="divider my-0"></div>
  </div>
  <div class="flex justify-between items-center mt-4">
  <button class="bg-white border px-4 h-10 rounded-lg flex items-center justify-center gap-2">
    <img class="w-6 h-6" src="https://img.icons8.com/ios-glyphs/30/000000/facebook-like.png" alt="like icon"/>
  </button>
  <button class="bg-white text-[#0E7A81] font-bold border px-6 h-10 rounded-lg">Adopt</button>
  <button class="bg-white text-[#0E7A81] font-bold border px-6 h-10 rounded-lg">Details</button>
</div>


    
    </div>
        `;
    pestContainer.append(card)
  });
};
// display show the categories
const displayCategories = (categories) => {
  const buttonContainer = document.getElementById("category-button");
  categories.forEach((item) => {
    const button = document.createElement("button");
    button.classList.add("categoryButton");
    button.innerHTML = item.category;
    let fixedIconUrl = item.category_icon.replace(".com.com", ".com");
    button.innerHTML = `
      <img src="${fixedIconUrl}" alt="${item.category}" class="w-12 h-12 m-3 ">
      ${item.category}
    `;
    buttonContainer.append(button);
  });
};
// Call function on page load
// loadAllPets();

// Create DisplayCategories
// const displayCategories = (categories)=>{
//     const category = document.getElementById('category-button')
//    categories.forEach((item) =>{
//     // console.log(item)
//     // create the button
//     const button= document.createElement('button')
//     button.classList= "bg-[#0E7A95] rounded-full h-8 w-12 mt-2 lg:h-16 w-36 lg:mt-20 text-white hover:bg-[#09666A] transition text-center w-11/12 mx-auto flex flex-col items-center lg:flex items-center justify-center";
//     button.innerText =  item.category
//     // add button category container
//     category.append(button);
//    })
// }

loadCategories();
loadAllPets();
