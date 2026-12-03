const express = require('express')
const app = express()
const cors = require('cors')

app.use(express.json())
app.use(cors({
    origin : 'http://127.0.0.1:5500'
}));
const mysql = require('mysql2/promise')
const db = mysql.createPool({
    host : 'localhost',
    user : 'root',
    password : 'vipulhydra',
    database : 'user'
})
app.post('/register', async (req ,res) =>{
    try{
        console.log(req.body);
        const {username , password,fullname,email,dob} = req.body
        const [result] = await db.execute(
            'insert into user (username , password ,fullname,email,dob) values (?,?,?,?,?)',
            [username , password,fullname,email,dob]
        );
        res.status(201).json({
            message : 'registration  successfull',
            noteId : result.insertId
        })
        }catch(error){
            console.log(error)
            res.status(500).json({
                message : 'Database error'
            })
    }
    });


app.post('/login',async (req,res) =>{
    try{
        
        const {username , password} = req.body
        const [result] = await db.execute(
            'select * from user where username = ? OR email = ?',
            [username,username]
        )
        
        if(result.length === 0){
            return res.status(401).json({
            message: "Invalid email or password"
        });
    }
        const user =  result[0]
        if( password == user.password){
            return res.status(201).json({
                message : 'Login successful'

            })
        }
        else{
                return res.status(401).json({
                message: "Invalid email or password"
            })
        }

    
}catch(error){
        console.log(error)
            res.status(500).json({
                message : 'Database error'
            })
    }
})


app.listen(5001,()=> {console.log("server is running on port 5001")})
