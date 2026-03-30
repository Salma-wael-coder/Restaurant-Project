
let posters = {
    dessert:"desert/poster.jpg",
    coffe :"coffe/post.jpg",
    food:"food/bopster.jpg",
}
let imagescoffe = [{ namee:"Hot Chocolate",
    price:"4$",
    img:"coffe/theocrazzolara-cocoa-4527164_1280.jpg"},
    {namee:"Tea", price:"5$",img:"coffe/congerdesign-cup-829527_1280.jpg"},
{namee:"Cooffe",price:"2$",img:"coffe/gadost0-cappuccino-756490_1280.jpg"}]
   
let showcoffe = function(){
    let container = document.getElementById("products");
    container.innerHTML="";
     let row = `<div class="row g-5">`; 
    for(let i=0;i<imagescoffe.length;i++){
       row += ` 
          <div class="col-lg-4 col-md-6 col-sm-12">
            <div class="card">
              <img src=${imagescoffe[i].img}>
              <div class="card-body">
                <div class="card-title">
                   <h3>${imagescoffe[i].namee}</h3>
                   <div class="card-text">
                   <h3>${imagescoffe[i].price}</h3>
                   </div>
                </div>
               
                 <div class="d-flex justify-content-center align-items-center gap-2">
<button class="btn btn-dark plus">+</button>
<input type="text" value="1" min="1"  class="form-control w-25 text-center" >
<button class="btn btn-dark diff">-</button>
</div>
        <div class="btn btn-warning d-flex justify-content-center " >Buy</div>       
            
              </div>

            </div>
          </div>`;
           
    }
     row += `</div>`; // نغلق الـ row
    container.innerHTML = row;
}

let desert = document.getElementById("desert");
let hero = document.querySelector(".hero");
let imagesdesert = [{namee:"Sugary Cake",price:"8$",img:"desert/eatde-cherry-cake-8152717_1280.jpg"},
    {namee:"Catree",price:"1$",img:"desert/einladung_zum_essen-dessert-1786311_1280.jpg"},
    {namee:"Pan Cake",price:"12$",img:"desert/ritae-pancakes-1984716_1280.jpg"},
    {namee:"Mini Cake",price:"10$",img:"desert/pexels-cake-1284548_1280.jpg"},
    {namee:"Tarte",price:"6$",img:"desert/ritae-fruit-cake-6879428_1280.jpg"},
    {namee:"Ice Cream Choco",price:"9$",img:"desert/kandykandoo-sweet-3244685_1280.jpg"},
    {namee:"Mochi",price:"3$",img:"desert/alexas_fotos-macarons-4632931_1280.jpg"},
    {namee:"Shop Sticks",price:"3$",img:"desert/jarmoluk-bananas-282313_1280.jpg"},
    {namee:"Cup Cake",price:"2$",img:"desert/ritae-muffin-3510308_1280.jpg"}
]
let showdesert = function(){
    let container = document.getElementById("products");
    container.innerHTML = "";
     let row = `<div class="row g-5">`; 
    for(let i=0;i<imagesdesert.length;i++){
    row+=` <div class="col-lg-4 col-md-6 col-sm-12">
            <div class="card">
              <img src=${imagesdesert[i].img}>
              <div class="card-body">
                <div class="card-title">
                   <h3>${imagesdesert[i].namee}</h3>
                   <div class="card-text">
                   <h3>${imagesdesert[i].price}</h3>
                   </div>
                </div>
               
                 <div class="d-flex justify-content-center align-items-center gap-2">
<button class="btn btn-dark plus">+</button>
<input type="text" value="1" min="1"  class="form-control w-25 text-center" >
<button class="btn btn-dark diff">-</button>
</div>
        <div class="btn btn-warning d-flex justify-content-center " >Buy</div>       
            
              </div>

            </div>
          </div>`;
    }
    row += `</div>`; // نغلق الـ row
    container.innerHTML = row;
 }
  
desert.onclick = function(){
 hero.style.backgroundImage = `url(${posters.dessert})`;
 showdesert();
}
let coofee = document.getElementById("coofee");
coofee.onclick = function(){
    hero.style.backgroundImage = `url(${posters.coffe})`;
   showcoffe()
    
}
let imagesfood = [{namee:"Soup",price:"5$",img:"food/danad94d-hummus-4194192_1280.jpg"},
  {namee:"Souchi",price:"5$",img:"food/designdrawartes-sushi-5002639_1280.jpg"},
  {namee:"Tobaco",price:"8$",img:"food/djpresc16-gyro-1759333_1280.jpg"},
  {namee:"Marine Meat",price:"4$",img:"food/juangallardosevilla-sushi-2455981_1280.jpg"},
  {namee:"Salad",price:"2$",img:"food/menglei-sashimi-platter-2495970_1280.jpg"},
  {namee:"Italian Soup",price:"5$",img:"food/omisido-chicken-teriyaki-4813454_1280.jpg"},
  {namee:"Pizza",price:"8$",img:"food/px_steven_be-pizza-6478478_1280.jpg"},
  {namee:"Meat",price:"5$",img:"food/sunday133-braised-4992003_1280.jpg"},
  {namee:"Salamon",price:"5$",img:"food/wow_pho-food-712665_1280.jpg"},

];

let showfood = function(){
  let container = document.getElementById("products");
  container.innerHTML = "";
   let row = `<div class="row g-5">`; 
   for(let i=0;i<imagesfood.length;i++){
    row += `<div class="col-lg-4 col-md-6 col-sm-12">
            <div class="card">
              <img src=${imagesfood[i].img}>
              <div class="card-body">
                <div class="card-title">
                   <h3>${imagesfood[i].namee}</h3>
                   <div class="card-text">
                   <h3>${imagesfood[i].price}</h3>
                   </div>
                </div>
               
                 <div class="d-flex justify-content-center align-items-center gap-2">
<button class="btn btn-dark plus">+</button>
<input type="text" value="1" min="1"  class="form-control w-25 text-center" >
<button class="btn btn-dark diff">-</button>
</div>
        <div class="btn btn-warning d-flex justify-content-center " >Buy</div>       
            
              </div>

            </div>
          </div>`;
   }
    row += `</div>`; // نغلق الـ row
    container.innerHTML = row;

}
let food = document.getElementById("food");
food.onclick =function(){
hero.style.backgroundImage = `url(${posters.food})`;
showfood();
}
let all = document.getElementById("all");
all.onclick = function(){
  window.location.href="index.html";
}
let login = document.getElementById("login");

// login.onclick = function(){
//  document.body.innerHTML=`<div class="login-page" 
//      style="height:100vh; display:flex; justify-content:center; align-items:center; background:url('food/bopster.jpg'); background-size:cover; background-position:center; position:relative;">

//   <div class="login-box" 
//        style="background-color:rgba(193, 193, 99, 0.69); padding:40px; border-radius:15px; border:6px solid white; display:flex; flex-direction:column; gap:15px; width:300px; text-align:center;">

//     <h2 style="color:white; text-transform:uppercase;">login</h2>

//     <input type="text" placeholder="username" id="username"
//            style="padding:10px; border-radius:8px; border:none; outline:none;">
//            <span class="span1" style="color:red; font-size:12px;"></span>

//     <input type="password" placeholder="password" id="password"
//            style="padding:10px; border-radius:8px; border:none; outline:none;">
//               <span class="span2" style="color:red; font-size:12px;"></span>
//     <button id="loginBtn"
//             style="padding:10px; border-radius:8px; border:5px solid white; background-color:rgba(138,138,45,0.767); color:white; font-weight:600; cursor:pointer;">
//       login
//     </button>

//   </div>
// </div>`
//      let loginBtn = document.getElementById("loginBtn");
//      let username = document.getElementById("username");
//      let password = document.getElementById("password");
//      loginBtn.onclick = function(){
//        let span1 = document.querySelector(".span1");
//        if(username.value.trim()=="" ){
//          username.style.border = "3px solid   rgba(190, 38, 38, 0.8)";  
//         span1.textContent =  "This Field Required";
//         return;
//       }

      
//       if(username.value.trim().length <= 3){
//     username.style.border = "3px solid rgba(146, 23, 23, 0.8)"; 
//     span1.textContent =  "Should Contain More Than 3 characters";
   
//     return;
// }
//       else{
//          username.style.border = "";  
//           span1.textContent =  "";
//       }
//        let span2 = document.querySelector(".span2");
//        if(password.value.trim() =="" ){
//          password.style.border = "3px solid   rgba(190, 38, 38, 0.8)";  
//         span2.textContent =  "This Field Required";
//         return;
       
//       }
      
//         if(password.value.trim().length <= 3){
//     password.style.border = "3px solid rgba(146, 23, 23, 0.8)";  
//     span2.textContent =  "Should Contain More Than 3 characters";
   
//     return;
// }
     
//       else {
//          password.style.border = "";  
//            span2.textContent =  "";
//       }
//  window.alert("Login Success")
//       window.location.href = "index.html";
     
     
 
// }
// }
 document.getElementById("products").addEventListener("click",function(e){
  if(e.target.classList.contains("btn-warning")){
   
    showlogin();
  }
 })

document.getElementById("products").addEventListener("click",function(e){
  if(e.target.classList.contains("plus")){
    let input = e.target.nextElementSibling;
    input.value = +input.value + 1;
  }
});
document.getElementById("products").addEventListener("click",function(e){
  if(e.target.classList.contains("diff")){
    let input = e.target.previousElementSibling;
    if(input.value>1)
      input.value = +input.value - 1;
  }
})
   document.addEventListener("click", function(e){
  if(e.target.classList.contains("btn-warning")){
    // showlogin();
  
     
     document.body.innerHTML=`<div class="login-page" 
     style="height:100vh; display:flex; justify-content:center; align-items:center; background-color:rgba(138,138,45,0.767);">
  <div class="login-box" 
       style="background-color:rgba(255, 255, 255, 0.8);padding:40px; border-radius:15px; border:6px solid white; display:flex; flex-direction:column; gap:15px; width:300px; text-align:center;">

    <h2 style="color:black; text-transform:uppercase;">login</h2>

    <input type="text" placeholder="username" id="username"
           style="padding:10px; border-radius:8px; border:none; outline:none;">
     <span  style="color:red" class="span1"></span>
    <input type="password" placeholder="password" id="password"
           style="padding:10px; border-radius:8px; border:none; outline:none;">
      <span  style="color:red" class="span2"></span>
    <button id="loginBtn"
            style="padding:10px; border-radius:8px; border:5px solid white; background-color:rgba(138,138,45,0.767); color:white; font-weight:600; cursor:pointer;">
      login
    </button>
   <h6 style="
  color:#8a8f98;
  margin-top:5px;
  font-size:15px;
  font-weight:400;
  letter-spacing:0.3px;
">
  Don't have an account?
</h6>
<p id="signup" style="
    color:#0d6efd;
    text-decoration:none;
    margin-left:1px;
    font-size:15px;
    font-weight:200;
    cursor:pointer;
  "
  onmouseover="this.style.textDecoration='underline'"
  onmouseout="this.style.textDecoration='none'"
  onmouseout=this.style.hover='none'">
    Sign up
  </p>
  </div>
  
</div>`;

     let loginBtn = document.getElementById("loginBtn");
     let username = document.getElementById("username");
     let password = document.getElementById("password");
     loginBtn.onclick = function(){
      let span1 = document.querySelector(".span1");
       if(username.value.trim()=="" ){
         username.style.border = "3px solid   rgba(190, 38, 38, 0.8)";  
        span1.textContent =  "This Field Required";
        return;
      }

      
      if(username.value.trim().length <= 3){
    username.style.border = "3px solid rgba(146, 23, 23, 0.8)"; 
    span1.textContent =  "Should Contain More Than 3 characters";
   
    return;
}
      else{
         username.style.border = "";  
          span1.textContent =  "";
      }
       let span2 = document.querySelector(".span2");
       if(password.value.trim() =="" ){
         password.style.border = "3px solid   rgba(190, 38, 38, 0.8)";  
        span2.textContent =  "This Field Required";
        return;
       
      }
      
        if(password.value.trim().length <= 3){
    password.style.border = "3px solid rgba(146, 23, 23, 0.8)";  
    span2.textContent =  "Should Contain More Than 3 characters";
   
    return;
}
 else{
         password.style.border = "";  
          span2.textContent =  "";
          
      }
      window.alert("Login Success");
      window.location.href = "index.html"
     }
    let signup = document.getElementById("signup");
    signup.onclick = function(){
     showregest();
    }
  }

});

  // let regist = document.getElementById("regist");
  // regist.onclick = function(){
  //    showregest();
  // }

let showlogin = function(){
 document.body.innerHTML=`<div class="login-page" 
     style="height:100vh; display:flex; justify-content:center; align-items:center; background-color:rgba(138,138,45,0.767);">
  <div class="login-box" 
       style="background-color:rgba(255, 255, 255, 0.8);padding:40px; border-radius:15px; border:6px solid white; display:flex; flex-direction:column; gap:15px; width:300px; text-align:center;">

    <h2 style="color:black; text-transform:uppercase;">login</h2>

    <input type="text" placeholder="username" id="username"
           style="padding:10px; border-radius:8px; border:none; outline:none;">

    <input type="password" placeholder="password" id="password"
           style="padding:10px; border-radius:8px; border:none; outline:none;">

    <button id="loginBtn"
            style="padding:10px; border-radius:8px; border:5px solid white; background-color:rgba(138,138,45,0.767); color:white; font-weight:600; cursor:pointer;">
      login
    </button>
   <h6 style="
  color:#8a8f98;
  margin-top:5px;
  font-size:15px;
  font-weight:400;
  letter-spacing:0.3px;
">
  Don't have an account?
</h6>
<p id="signup" style="
    color:#0d6efd;
    text-decoration:none;
    margin-left:1px;
    font-size:15px;
    font-weight:200;
    cursor:pointer;
  "
  onmouseover="this.style.textDecoration='underline'"
  onmouseout="this.style.textDecoration='none'"
  onmouseout=this.style.hover='none'">
    Sign up
  </p>
  </div>
  
</div>`;

     let loginBtn = document.getElementById("loginBtn");
     let username = document.getElementById("username");
     let password = document.getElementById("password");
     loginBtn.onclick = function(){
      let span1 = document.querySelector(".span1");
       if(username.value.trim()=="" ){
         username.style.border = "3px solid   rgba(190, 38, 38, 0.8)";  
        span1.textContent =  "This Field Required";
        return;
      }

      
      if(username.value.trim().length <= 3){
    username.style.border = "3px solid rgba(146, 23, 23, 0.8)"; 
    span1.textContent =  "Should Contain More Than 3 characters";
   
    return;
}
      else{
         username.style.border = "";  
          span1.textContent =  "";
      }
       let span2 = document.querySelector(".span2");
       if(password.value.trim() =="" ){
         password.style.border = "3px solid   rgba(190, 38, 38, 0.8)";  
        span2.textContent =  "This Field Required";
        return;
       
      }
      
        if(password.value.trim().length <= 3){
    password.style.border = "3px solid rgba(146, 23, 23, 0.8)";  
    span2.textContent =  "Should Contain More Than 3";
   
    return;
}
 else{
         password.style.border = "";  
          span2.textContent =  "";
      }

      window.location.href = "index.html"
     }
    let signup = document.getElementById("signup");
    signup.onclick = function(){
     showregest();
    }
  }


let showregest = function(){
 document.body.innerHTML = `<div class="register-page" 
     style="height:100vh; display:flex; justify-content:center; align-items:center; background-color:rgba(138,138,45,0.767);">

  <div class="register-box" 
       style="background-color:rgba(255, 255, 255, 0.8); padding:40px; border-radius:15px; border:6px solid white; display:flex; flex-direction:column; gap:15px; width:300px; text-align:center;">

    <h2 style="color:black; text-transform:uppercase;">register</h2>

    <input type="text" placeholder="username" id="regUsername"
           style="padding:10px; border-radius:8px; border:none; outline:none;">
       <span class = "span1" style="color:red; font-size:12px;"></span>
    <input type="email" placeholder="email" id="regEmail"
           style="padding:10px; border-radius:8px; border:none; outline:none;">
       <span class = "span2" style="color:red; font-size:12px;"></span>
    <input type="password" placeholder="password" id="regPassword"
           style="padding:10px; border-radius:8px; border:none; outline:none;">
        <span class = "span3" style="color:red; font-size:12px;"></span>   
    <input type="password" placeholder="confirm password" id="regConfirm"
           style="padding:10px; border-radius:8px; border:none; outline:none;">
         <span class = "span4" style="color:red; font-size:12px;"></span>
    <button id="registerBtn"
            style="padding:10px; border-radius:8px; border:5px solid white; background-color:rgba(138,138,45,0.767); color:white; font-weight:600; cursor:pointer;">
      register
    </button>
    <h6 style="
  color:#8a8f98;
  margin-top:5px;
  font-size:15px;
  font-weight:400;
  letter-spacing:0.3px;
">
  Already have an account?
</h6>
<p  id="login" style="
    color:#0d6efd;
    text-decoration:none;
    margin-left:1px;
    font-size:15px;
    font-weight:200;
    cursor:pointer;
  "
  onmouseover="this.style.textDecoration='underline'"
  onmouseout="this.style.textDecoration='none'"
  onmouseout=this.style.hover='none'">
   Log in
  </p>
  </div>
</div>`;
    let registerBtn = document.getElementById("registerBtn");
    registerBtn.onclick = function(){
    let regUsername = document.getElementById("regUsername");
    let regEmail =  document.getElementById("regEmail");
    let regPassword =  document.getElementById("regPassword");
    let regConfirm = document.getElementById("regConfirm");

     let span1 = document.querySelector(".span1");
       if(regUsername.value.trim()=="" ){
         regUsername.style.border = "3px solid   rgba(190, 38, 38, 0.8)";  
        span1.textContent =  "This Field Required";
        return;
      }

      
      if(regUsername.value.trim().length <= 3){
    regUsername.style.border = "3px solid rgba(146, 23, 23, 0.8)"; 
    span1.textContent =  "Should Contain More Than 3 characters";
   
    return;
}
      else{
         regUsername.style.border = "";  
          span1.textContent =  "";
      }
       let span2 = document.querySelector(".span2");
       if(regEmail.value.trim() =="" ){
         regEmail.style.border = "3px solid   rgba(190, 38, 38, 0.8)";  
        span2.textContent =  "This Field Required";
        return;
       
      }
      
        if(regEmail.value.trim().length <= 10){
    regEmail.style.border = "3px solid rgba(146, 23, 23, 0.8)";  
    span2.textContent =  "Should Contain More Than 10 characters && @gmail.com";
   
    return;
}
 else{
         regEmail.style.border = "";  
          span2.textContent =  "";
      }

let span3 = document.querySelector(".span3");
       if(regPassword.value.trim() =="" ){
         regPassword.style.border = "3px solid   rgba(190, 38, 38, 0.8)";  
        span3.textContent =  "This Field Required";
        return;
       
      }
      
        if(regPassword.value.trim().length <= 3){
    regPassword.style.border = "3px solid rgba(146, 23, 23, 0.8)";  
    span3.textContent =  "Should Contain More Than 3 characters ";
   
    return;
    
}
else{
         regPassword.style.border = "";  
          span3.textContent =  "";
      }
let span4 = document.querySelector(".span4");
       if(regConfirm.value.trim() =="" ){
         regConfirm.style.border = "3px solid   rgba(190, 38, 38, 0.8)";  
        span4.textContent =  "This Field Required";
        return;
       
      }
      
        if(regConfirm.value.trim().length <= 3){
    regConfirm.style.border = "3px solid rgba(146, 23, 23, 0.8)";  
    span4.textContent =  "Should Contain More Than 3 characters";
   
    return;
}
     
      else {
         regConfirm.style.border = "";  
           span4.textContent =  "";
      }
 
     
      window.alert("Registration Success");
      window.location.href = "index.html";
    }
    let login = document.getElementById("login");
    login.onclick = function(){
      showlogin();
    }
  }
  
