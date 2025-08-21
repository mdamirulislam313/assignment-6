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
// load Pets by category
const loadButton = (categoryName) => {
  fetch(`https://openapi.programming-hero.com/api/peddy/category/${categoryName}`)
    .then((res) => res.json())
    .then((data) => displayAllPest(data.data))
    .catch((error) => console.log(error));
};

// modal container
const displayDetails = (pet) => {
  const detailContainer = document.getElementById("modalContent"); // ✅ Correct ID

  detailContainer.innerHTML = `
    <img src="${pet.image}" alt="Pet Image" class="w-full h-48 object-cover rounded mb-4" />
    <h2 class="text-xl font-bold">${pet.pet_name}</h2>
    <p><strong>Breed:</strong> ${pet.breed}</p>
    <p><strong>Birth:</strong> ${pet.date_of_birth}</p>
    <p><strong>Gender:</strong> ${pet.gender}</p>
    <p><strong>Price:</strong> $${pet.price}</p>
    <p class="mt-2 text-gray-700">${pet.pet_details || "No details available."}</p>
  `;

  // Show the modal
  document.getElementById("customModal").showModal(); // ✅ Correct modal ID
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
  pestContainer.innerHTML = "";
  pest.forEach((pests) => {
    // console.log(pests);
    const card = document.createElement("div");
    card.classList.add('card')
    card.innerHTML = `
        <figure class="overflow-hidden">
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
 <div class="flex flex-wrap gap-2 justify-between items-center mt-4">
  <button class="bg-white border px-4 h-10 rounded-lg flex items-center justify-center gap-2">
    <img class="w-6 h-6" src="https://img.icons8.com/ios-glyphs/30/000000/facebook-like.png" alt="like icon"/>
  </button>
  
  <button class="categoryButton cursor-pointer bg-white text-[#0E7A81] font-bold border px-6 h-10 rounded-lg">
    Adopt
  </button>
  
  <button on class="categoryButton cursor-pointer bg-white text-[#0E7A81] font-bold border px-6 h-10 rounded-lg">
    Details
  </button>
</div>
 
    </div>
        `;
        // 👉 Add this inside displayAllPest's pest.forEach loop
const detailsBtn = card.querySelector("button:last-child");
detailsBtn.addEventListener("click", () => {
  displayDetails(pests);
});

    pestContainer.append(card)
  });
};
// display show the categories
const displayCategories = (categories) => {
  const buttonContainer = document.getElementById("category-button");
  let activeButton = null;
  categories.forEach((item) => {
    //change the URl link 
    let fixedIconUrl = item.category_icon.replace(".com.com", ".com");

    // Create button element
    const button = document.createElement("button");

    // Add Tailwind classes
    button.className =
      "categoryButton";

    // Add inner HTML
    button.innerHTML = `
      <img src="${fixedIconUrl}" alt="${item.category}" class="w-10 h-10 mx-2" />
      <span class="text-lg font-semibold">${item.category}</span>
    `;

    // Add click event
    button.addEventListener("click", () => {
      loadButton(item.category); 
      if(activeButton){
        activeButton.classList.remove("active")
      }
      button.classList.add("active")
      activeButton = button;
    });

    // Append to container
    buttonContainer.appendChild(button);
  });
};
// modal popup


loadCategories();
loadAllPets();
