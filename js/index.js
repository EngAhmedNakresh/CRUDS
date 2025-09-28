let BasicId = "";
let nameMeal = document.getElementById("nameMeal");
let priceMeal = document.getElementById("priceMeal");
let category = document.getElementById("category");
let description = document.getElementById("description");
let Search = document.getElementById("Search");

let RequiredMeals =[]

if(localStorage.getItem("Meal") != null){
    RequiredMeals = JSON.parse(localStorage.getItem("Meal"))
    displayMeals()
}
function addproduct(){

    let Meal ={
        name: nameMeal.value,
        price: priceMeal.value,
        category:category.value,
        description:description.value
    }

    RequiredMeals.push(Meal);
    localStorage.setItem("Meal", JSON.stringify(RequiredMeals))
    
    displayMeals()
    clearInput()
}

function displayMeals(){
    
    let emptyMeal ="";

    for (let i = 0; i < RequiredMeals.length; i++) {
        emptyMeal+=`<div class="col-lg-4 col-md-6 col-sm-12">
                        <div class="card">
                            <img class="w-100" src="imge/images.jpg" alt="">
                            <div class="content-card p-4">
                                    <h3>NAME MEAL:: <span>${RequiredMeals[i].name}</span></h3>
                                    <h4>PRICE MEAL:: <span>${RequiredMeals[i].price}</span></h4>
                                    <h5>SIZE:: <span>${RequiredMeals[i].category}</span></h5>
                                    <h6>DESCRIPTION:: <span>${RequiredMeals[i].description}</span></h6>
                                    
                                    <button onclick='deleteCard(${i})' class="btn btn-danger w-100 mt-3">Delete</button>
                                    <a href="#top">
                                    <button onclick="updateProduct(${i})" class="btn btn-warning w-100 mt-2">UP Date</button>
                                    </a>
                            </div>
                        </div>
                    </div>`
    }

    document.getElementById("demo").innerHTML = emptyMeal;
}


function clearInput(){
    nameMeal.value = "";
    priceMeal.value ="";
    category.value ="";
    description.value="";
}


function deleteCard(i){
    
    RequiredMeals.splice(i, 1);
    localStorage.setItem("Meal", JSON.stringify(RequiredMeals))
    displayMeals()
}


function updateProduct(i){

    document.getElementById("add").style.display = "none";
    document.getElementById("update").className ="btn btn-warning w-100 mt-3 d-block";
    
    
    
    
    nameMeal.value = RequiredMeals[i].name
    priceMeal.value = RequiredMeals[i].price
    category.value = RequiredMeals[i].category
    description.value = RequiredMeals[i].description
    
    
    BasicId = i


}
function finalUpdate(){

    let Meal ={
        name: nameMeal.value,
        price: priceMeal.value,
        category:category.value,
        description:description.value
    }
    
    RequiredMeals[BasicId] = Meal

    localStorage.setItem("Meal", JSON.stringify(RequiredMeals));
    displayMeals()


    document.getElementById("update").className =" d-none";
    document.getElementById("add").className ="btn btn-primary w-100 mt-3 d-block";

    clearInput()
}







function Searchdata(){
    let term = Search.value

    let emptyMeal ="";

    for (let i = 0; i < RequiredMeals.length; i++) {

        if(RequiredMeals[i].name.toLowerCase().includes(term.toLowerCase())){
            emptyMeal+=`<div class="col-lg-4 col-md-6 col-sm-12">
            <div class="card">
            <img class="w-100" src="imge/images.jpg" alt="">
            <div class="content-card p-4">
            <h3>NAME MEAL:: <span>${RequiredMeals[i].name}</span></h3>
                    <h4>PRICE MEAL:: <span>${RequiredMeals[i].price}</span></h4>
                    <h5>SIZE:: <span>${RequiredMeals[i].category}</span></h5>
                    <h6>DESCRIPTION:: <span>${RequiredMeals[i].description}</span></h6>
                    
                    <button onclick='deleteCard(${i})' class="btn btn-danger w-100 mt-3">Delete</button>
                    <a href="#top">
                    <button onclick="updateProduct(${i})" class="btn btn-warning w-100 mt-2">UP Date</button>
                    </a>
                    </div>
            </div>
        </div>`
        }else if(RequiredMeals[i].price.toLowerCase().includes(term.toLowerCase())){
            emptyMeal+=`<div class="col-lg-4 col-md-6 col-sm-12">
            <div class="card">
            <img class="w-100" src="imge/images.jpg" alt="">
            <div class="content-card p-4">
            <h3>NAME MEAL:: <span>${RequiredMeals[i].name}</span></h3>
                    <h4>PRICE MEAL:: <span>${RequiredMeals[i].price}</span></h4>
                    <h5>SIZE:: <span>${RequiredMeals[i].category}</span></h5>
                    <h6>DESCRIPTION:: <span>${RequiredMeals[i].description}</span></h6>
                    
                    <button onclick='deleteCard(${i})' class="btn btn-danger w-100 mt-3">Delete</button>
                    <a href="#top">
                    <button onclick="updateProduct(${i})" class="btn btn-warning w-100 mt-2">UP Date</button>
                    </a>
                    </div>
            </div>
        </div>`
        }else if(RequiredMeals[i].category.toLowerCase().includes(term.toLowerCase())){
            emptyMeal+=`<div class="col-lg-4 col-md-6 col-sm-12">
            <div class="card">
            <img class="w-100" src="imge/images.jpg" alt="">
            <div class="content-card p-4">
            <h3>NAME MEAL:: <span>${RequiredMeals[i].name}</span></h3>
                    <h4>PRICE MEAL:: <span>${RequiredMeals[i].price}</span></h4>
                    <h5>SIZE:: <span>${RequiredMeals[i].category}</span></h5>
                    <h6>DESCRIPTION:: <span>${RequiredMeals[i].description}</span></h6>
                    
                    <button onclick='deleteCard(${i})' class="btn btn-danger w-100 mt-3">Delete</button>
                    <a href="#top">
                    <button onclick="updateProduct(${i})" class="btn btn-warning w-100 mt-2">UP Date</button>
                    </a>
                    </div>
            </div>
        </div>`
        }else if(RequiredMeals[i].description.toLowerCase().includes(term.toLowerCase())){
            emptyMeal+=`<div class="col-lg-4 col-md-6 col-sm-12">
            <div class="card">
            <img class="w-100" src="imge/images.jpg" alt="">
            <div class="content-card p-4">
            <h3>NAME MEAL:: <span>${RequiredMeals[i].name}</span></h3>
                    <h4>PRICE MEAL:: <span>${RequiredMeals[i].price}</span></h4>
                    <h5>SIZE:: <span>${RequiredMeals[i].category}</span></h5>
                    <h6>DESCRIPTION:: <span>${RequiredMeals[i].description}</span></h6>
                    
                    <button onclick='deleteCard(${i})' class="btn btn-danger w-100 mt-3">Delete</button>
                    <a href="#top">
                    <button onclick="updateProduct(${i})" class="btn btn-warning w-100 mt-2">UP Date</button>
                    </a>
                    </div>
            </div>
        </div>`
        }
    }

    document.getElementById("demo").innerHTML = emptyMeal;
}



function showMessage() {
    alert("✅ تم طلب الأوردر بنجاح");
}