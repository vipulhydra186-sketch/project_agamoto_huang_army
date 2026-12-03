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
const lp1 = document.getElementById('lp1')

if(rb1){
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
}
 

const loginForm = document.querySelector('.login-form');
if(loginForm){

loginForm.addEventListener('submit', async (event) => {

    // Stop default HTML form submission
    event.preventDefault();

    lp1.textContent = '';

    try {
        const response = await fetch('http://localhost:5001/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: lname.value,
                password: lpass.value
            })
        });

        const data = await response.json();

        console.log(data);

        if (response.ok && data.message === 'Login successful') {
            sessionStorage.setItem('user', JSON.stringify(data.user));

            window.location.href = 'profile.html';

            // Navigate ONLY after successful authentication
            window.location.href = 'main.html';


        } else {

            lp1.textContent = data.message || 'Login failed';

        }

    } catch (error) {

        console.log(error);
        lp1.textContent = 'Unable to connect to server';

    }

});
}
