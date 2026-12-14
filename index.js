/* global __dirname, process */

const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');

const fs = require('fs').promises;
const url = require('url');


const BACKEND_URL_USER = "https://use-theapp.onrender.com"; //"http://localhost:3001";

const app = express();
const PORT = 3003;

//const args = process.argv.slice(2);
//const PORT = args[0] || process.env.PORT || 3303;

app.use(cookieParser());
//var urlencodedParser = bodyParser.urlencoded({ extended: false })
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // for form data

app.use(express.static(
  path.join(__dirname)));

app.use(express.static(
  path.join(__dirname, '../../resource')));
  
console.log('__dirname ' + __dirname);
//const filePath = BACKEND_URL_USER + path.join( __dirname, 'filerecs', 'user', 'userfile.json');
//const filePath = '../loginpageusetheapp.git/backend/filerecs/user/userfile.json';  //path.join('/loginpageusetheapp.git' ,  'backend', 'filerecs', 'user', 'userfile.json');
//const filePath = BACKEND_URL_USER + '/filerecs/user/userfile.json';
//const filePath = path.join(`${BACKEND_URL_USER}`, 'filerecs','user','userfile.json');

//const filePath = "E:/loginpageusetheapp.git/backend/filerecs/user/userfile.json";
const filePath = path.join(__dirname, 'backend', 'filerecs','user','userfile.json');

console.log('filePath ' + filePath);

// Serve static files from the "frontend" folder
//app.use(express.static(path.join(__dirname, '../frontend' )));


//app.use(express.static(
//  path.join(__dirname, '../')));

const getUsersData = () => {
    try {
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
    }
    catch (err) {
        console.error('Error reading userfile.json:' , err.message);
        return [];
    }
};
//app.use( express.static(
//  path.join(__dirname, '../../index.html')));


console.log("Start: ");

app.get('/getUsers', (req, res) => {
    res.json(getUsersData());
    });
    
app.get('/', (req, res) => {
//  res.sendFile(path.join(__dirname, '../frontend/index.html'));
  //res.sendFile(path.join(__dirname, '../index.html'));
  res.sendFile(path.join(__dirname, 'index.html'));
  
});

console.log("/login");
app.post('/validlogin',  async function (req, res) {
     console.log("Got a POST request for /validlogin");
    const userApp = 'PostItApp';
    //var userData = req.body;
    const { password, login } = req.body;
   // const  userApp = req.query.userApp;
   //     const  password = req.query.password;
   //         const  login = req.query.login;
//console.log("userApp  :", userApp + ' ' + password + ' ' + login);

console.log("login " + login);
    
    try {
    // Read existing file (or start empty if not found)
    let existingData = {};
    let records = {};
    //if (fs.exists(filePath)) {
//      const fileContent = fs.readFileSync(filePath, 'utf-8');
//      records = JSON.parse(fileContent); 
      console.log("filePath  :" + filePath);

      
      const fileContent = await fs.readFile(filePath, 'utf-8');
       console.log("fileContent  : " + fileContent);
      records = JSON.parse(fileContent); 
      console.log("records  :");
      console.log("records x :", records);
//      existingData = JSON.parse(fileContent);
      //console.log("existingData :", existingData);
    //};
    //records = existingData;

    if (records.length === 0) {
      return res.status(400).json({ error: 'No records provided' });
    }
    else if (records.length === 1) {
    //If it's a single object, wrap it in an array
      if (!Array.isArray(records)) {
          records = [records];
          existingData = records;
      }
    }
    else
    {
  //      console.log("user x " );
      // If it's not already an array, convert object into array of {identifier, ...fields}
      if (!Array.isArray(records)) {
        records = Object.entries(records).map(([key, value]) => ({
        user: key,   // preserve "user1", "user2", "user3"
        name: value.name,
        login: value.login,
        userId: value.userId,
        password: value.password,
        userApp: value.userApp,
        email: value.email,
        firstName: value.firstName,
        middleName: value.middleName,
        lastName: value.lastName,
        idPic: value.files?.fileImg || null
        
        //...value           // include the actual user fields
        }));
    //    console.log("user x1 " );
        existingData = records;
      }
   }

   // console.log("user " + existingData["2026-13500"].login + ' ' + existingData["2026-13500"].password + ' ' + existingData["2026-13500"].userApp + ' ');
//    //var user = existingData["user" + id];
    const matchLoginPwd = existingData.find(
                u => u.login === login &&
                    u.password === password &&
                    u.userApp === userApp
               ) || null;
   console.log("matchLoginPwd ", matchLoginPwd);
    if (!matchLoginPwd)  {
     //  console.log( ' user1 not found error ');
      return res.status(404).json({success: false, message: `${login} - User login attempt failed. Try again.`});
    }
//    else
//    
//    console.log("user 1 : " + matchLoginPwd.login + " has successfully logged in." );
   
  // console.log("matchLoginPwd ", matchLoginPwd);
    res.json({
      message: 'Login successfully',
      success: true,
      userData: matchLoginPwd
      });
      console.log("bye bye");
    //res.send('<p>' + 'Record added successfully' + '</p>');

    } catch (err) {
    res.status(500).json({ sucess: false, 
        error: 'File/database error', 
        details: err.message });

  }

});



//console.log('app.listen');
app.listen(PORT, () => {
  console.log(`Live on http://192.168.1.148:${PORT}`);
  //console.log(`Home http://localhost:${PORT}`);
  //console.log(`UseTheApp http://localhost:${PORT}/UseTheApp/frontend/`);
  //console.log(`Live on http://localhost:${PORT}/PostItApp/frontend/`);

  
});