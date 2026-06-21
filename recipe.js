const submitBtn=document.querySelector("#searchBtn");
// c inputBtn=document.querySelector("#inputBtn");
let inpuBtn=document.querySelector("#inputBtn");
let dishName=document.querySelector("#dishName");
let dishImg=document.querySelector("#dishImg");
let ingredients=document.querySelector(".ingredients");
let instruction=document.querySelector(".instructionRESULT");
let resultBox=document.querySelector("#Resul");


function getIngredients(meal){
    let ingredeint="";
    for(let i=1;i<=20;i++){
        let ing=meal[`strIngredient${i}`];
        let mass=meal[`strMeasure${i}`];
    
    if(ing && mass.trim()!=""){
        ingredeint+=`<li>${ing}-${mass}</li>`;
    }
}
return `<h3>Ingredients</h><ul>${ingredeint}</ul>`;
}



const apiFn=async(query)=>{
    try{
let resolve=await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
console.log(resolve);
let response=await resolve.json();
console.log(response);
resultBox.innerHTML=`Here is your recipe <i class="fa-regular fa-face-grin-stars fa-2xl" style="color: rgb(253, 189, 13);"></i>`;
dishName.innerText=response.meals[0].strMeal
// dishImg.innerHTML="<img src="strMealThumb"
dishImg.src=response.meals[0].strMealThumb;
let meal=response.meals[0];
ingredients.innerHTML=getIngredients(meal);
instruction.innerHTML=`<h3>Instruction</h><p>${meal.strInstructions}</p>`;
}catch{
    console.error("Error fetching API:");
}

}

submitBtn.addEventListener("click",(e)=>{
e.preventDefault();
let query=inpuBtn.value.trim();
if (query){
apiFn(query);
}else{
        console.log("Please enter a dish name or ingredient");
    }

})
