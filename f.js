const rfullname = document.getElementById('fullname')
const rname = document.getElementById('username')
const rdob = document.getElementById('dob')
const remail = document.getElementById('email')
const rpass = document.getElementById('password')

const rb1 = document.getElementById('rb1')
const rp1 = document.getElementById('rp1')
const lname = document.getElementById('lname')
const lpass = document.getElementById('lpass')
const lb1 = document.getElementById('lb1')

rb1.addEventListener("click",()=>{
    fetch('http://localhost:5001/register',{
        method : 'POST',
        headers : {
            "Content-Type": "application/json"
        },
        body : JSON.stringify({
            username : rname.value,
            password : rpass.value,
            fullname : rfullname.value,
            dob : rdob.value,
            email : remail.value
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data)
        rp1.textContent = data.message
    })
})
 lb1.addEventListener("click",()=>{
    
     fetch(`http://localhost:5001/login`,{
         method:'POST',
         headers : {
             'Content-Type': 'application/json'
        },
         body : JSON.stringify({
             username : lname.value,
             password : lpass.value
         })
     })
     .then(response => response.json())
     .then(data =>{
        console.log(data);
        if (data.message === 'Login successful') {
            window.location.href = 'home.html';
        }
        else {
            lp1.textContent = data.message;
        }
     })
     .catch(error => console.log(error));
 })
