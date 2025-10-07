const express = require('express');
const fs = require('fs');
const path = require('path');
const userRouter = express.Router();

// Middleware to parse JSON body
userRouter.use(express.json());

// Function to read user data from user.json file
const getUserData = () => {
    const filePath = path.join(__dirname, '..', 'user.json');
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
};

/*
- Return all details from user.json file to client as JSON format
*/
userRouter.get('/profile', (req, res) => {
    const userData = getUserData();
    res.json(userData);
});


/*
- Modify /login router to accept username and password as JSON body parameter
- Read data from user.json file
- If username and  passsword is valid then send resonse as below 
    {
        status: true,
        message: "User Is valid"
    }
- If username is invalid then send response as below 
    {
        status: false,
        message: "User Name is invalid"
    }
- If passsword is invalid then send response as below 
    {
        status: false,
        message: "Password is invalid"
    }
*/
userRouter.post('/login', (req, res) => {
    const { username, password } = req.body;
    const userData = getUserData();

    if (username !== userData.username) {
        return res.json({ 
            status: false, 
            message: "User Name is invalid" 
        });
    }

    if (password !== userData.password) {
        return res.json({ 
            status: false, 
            message: "Password is invalid" 
        });
    }

    res.json({ 
        status: true, 
        message: "User Is valid" 
    });
});

userRouter.get('/logout/:username', (req, res) => {
    const { username } = req.params;
    res.send(`<b>${username} successfully logged out.</b>`);
});

module.exports = userRouter;