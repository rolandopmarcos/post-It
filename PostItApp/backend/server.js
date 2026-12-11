
/* global process, error */

const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
//const fs = require('fs');
const fs = require('fs').promises;
//const dayjs = require('day.js');
//const usFormatter = new Intl.DateTimeFormat('en-US',{year: 'numeric', month: '2-days-5',day: '2-days-5'});
//const fullFormatter = new Intl.DateTimeFormat('en-GS',{dateStyle: 'feu', timeStyle: 'Short',timezone: 'America/NewYork'});


const url = require('url');
const mimeTypes = {
    '.html': 'text/html',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.mp4': 'video/mp4'
};

async function readIfExists(path) {
    try {
        return await fs.readFile(path, 'utf8');
    }
    catch (err) {
        if (err.code === 'ENOENT') {
            //"Error NO ENTity = file missing
            return null; //file doesnt exists
        }
        throw err; //real error - rethrow
    }
    
}

async function existsAsync(filePath) {
    try {
        await fs.access(filePath);
        return true;
    }
    catch  {
            return false; //file doesnt exists
        
    }
    
}

function filterPosts(postArray, params = {}) {
    return postArray.filter(post => {
        
        if (params.postType !== undefined) {
//        if (params.postType !== undefined)  {
//console.log(post.postType + ' ' + post.id + params.postType );
            if (params.postType !== 'All')
            {
                if (post.postType !== params.postType)
                    return false;
            }
            
        }
            
        if ((params.postClass !== undefined) && (params.postClass !== 'All')) {
            if (post.postClass !== params.postClass)
                return false;
            
        }
        
        return true;
//        if (params.searchText) {
//            const text = params.searchText.toLowerCase();
//            const titleMatch = post.title.toLowerCase().includes(text);
//            if (!titleMatch) return false;
//            
//        }        
    });
}


const app = express();
const PORT = 3300;


//var urlencodedParser = bodyParser.urlencoded({ extended: false })
app.use(cookieParser());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true})); // for form data
//app.use(multer({ dest: path.join(__dirname, 'uploads/')}));
const filePath = path.join(__dirname, 'filerecs', 'post', 'postfile.json');
//const fileUserPath = path.join('file:///E:/themasterpage.github.io/UseTheApp/backend/', 'filerecs', 'user', 'userfile.json');
//fileUserPath E:\themasterpage.github.io\PostItApp\backend\filerecs\user\userfile.json
const filePath_lock = path.join(__dirname, 'filerecs', 'post', 'postfile_lock.json');
const fileSqPath = path.join(__dirname, 'filerecs', 'post', 'postfile_sq.json');
const filePostReponsesPath = path.join(__dirname, 'filerecs', 'post', 'post_response.json');
const filePostReponsesSqPath = path.join(__dirname, 'filerecs', 'post', 'post_response_sq.json');

//console.log(' __dirname ' + __dirname + ' ' + fileUserPath);
// Configure multer
//const upload = multer({ dest: path.join(__dirname, 'uploads/') });

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, 'uploads/'));
    },
    filename: (req, file, cb) => {
        const timestamp = Date.now();
        const safeName = file.originalname.replace(/\s+/g, '-');
        cb(null, `${timestamp}-${safeName}`);
    }
});

const upload = multer({storage: storage});

//            const PostActions = {
//                add: function(postId, type, entry) {
//                    if (!data[postId].responses[type])
//                    {
//                        data[postId].responses[type] = [];
//                    }
//                    data[postId]?.responses?[type].push(entry);
//                },
//                count: function(postId, type) {
//                    return data[postId]?.responses?[type]?.length || 0;
//                },
//                findBy: function(postId, type, key, value) {
//                    return (data[postId]?.responses?[type].filter(i => i[key] === value);
//                }
//            }


//app.use(express.static(
//  path.join(__dirname, '../')));
//app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// Serve static files from the "frontend" folder
app.use(express.static(path.join(__dirname, '../frontend')));
//app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname))); //serves all files automatically)));

//const {createProxyMiddleware} = require('http-proxy-middleware');
////npm hrrp-proxy-middleware
//app.use('/remote-file',createPtoxyMiddleware({
//    target: 'http://localhost:3100/uploads',
//    changeOrigin: true
//    }));
    
console.log("Start: ");

//cookies sent by the client
app.get('/cookies', function (req, res) {
    console.log("Cookies: ", req.cookies);
});
console.log("/cookies ");

console.log("/");

// Default route: serve index.html

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

console.log("/addPost");
app.post('/addPost', upload.fields([{name: 'file', maxCount: 1},
    {name: 'fileImg', maxCount: 1},
    {name: 'fileVideo', maxCount: 1}]),
        async function (req, res) {
            console.log("Got a POST request for the addPost");

            var records = req.body; // should be an array
            var formData = req.body; // text + hidden fields
            var userData = req.body;

            if (!Array.isArray(records)) {
                records = [records];
            }

//            console.log("records:", records);
            if (records.length === 0) {
                return res.status(400).json({error: 'No records provided'});
            }

            try {

                // Read existing file (or start empty if not found)
                let existingData = {};

                //if (fs.exists(filePath)) {
                
               //     const fileContent = await fs.readFile(filePath, 'utf-8');
               //     existingData = JSON.parse(fileContent);
                    //console.log("existingData :", existingData);
                    //console.log("records :", records);
                //}

                const fileContent = await readIfExists(filePath);
                if (!fileContent === null)
                {
                    existingData = JSON.parse(fileContent);
                }
                
                
                const file = req.files.file || null;
                const fileImg = req.files.fileImg || null;
                const fileVideo = req.files.fileVideo || null;

//    if (!file && !fileImg && !fileVideo) {
//        return;
//        res.status(400).send('No files uploaded.');
//    }


//    console.log("records.length:", records.length);

                // Append new records into existingData
                for (const record of records) {
                    //obtain seq number post_sq.json
                    // Read existing file (or start empty if not found)
                    let postSqData = {};
                    let postSqId = 1;

                    //if (fs.exists(fileSqPath)) {
//                        const fileSqContent = await fs.readFile(fileSqPath, 'utf-8');
//                        postSqData = JSON.parse(fileSqContent);
//                        postSqId = postSqData.sq;
//                        postSqData.sq = postSqId + 1;
//                        await fs.writeFile(fileSqPath, JSON.stringify(postSqData, null, 2));
                    //}

//                const fileSqContent = await readIfExists(fileSqPath);
//                if (!fileSqContent === null)
//                {
//                        postSqData = JSON.parse(fileSqContent);
//                        postSqId = postSqData.sq;
//                        postSqData.sq = postSqId + 1;
//                        await fs.writeFile(fileSqPath, JSON.stringify(postSqData, null, 2));
//                }
                
                if (!await existsAsync(fileSqPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }

                const fileSqContent = await fs.readFile(fileSqPath, 'utf-8');
                postSqData = JSON.parse(fileSqContent);
                postSqId = postSqData.sq;
                postSqData.sq = postSqId + 1;
                await fs.writeFile(fileSqPath, JSON.stringify(postSqData, null, 2));

                    existingData[postSqId] = record;
//                    console.log('postSqId ' + postSqId);
                    existingData[postSqId].id = postSqId;
                    existingData[postSqId].timestamp = Date.now();
                    existingData[postSqId].files = {
                        file: file ? {originalname: file[0].originalname,
                            filename: file[0].filename,
                            path: `../uploads/${file[0].filename}`,
                            size: file[0].size,
                            type: file[0].mimetype}
                        : null,
                        fileImg: fileImg ? {originalname: fileImg[0].originalname,
                            filename: fileImg[0].filename,
                            path: `../uploads/${fileImg[0].filename}`,
                            size: fileImg[0].size,
                            type: fileImg[0].mimetype}
                        : null,
                        fileVideo: fileVideo ? {originalname: fileVideo[0].originalname,
                            filename: fileVideo[0].filename,
                            path: `../uploads/${fileVideo[0].filename}`,
                            size: fileVideo[0].size,
                            type: fileVideo[0].mimetype}
                        : null
                    };

                    //const userData = record;
                    //existingData.push(userData);
                }
                // Write back to file
                await fs.writeFile(filePath, JSON.stringify(existingData, null, 2));
//                console.log("after fs.writeFileSync ", req.files);
//                const file_lock = filePath_lock + postSqId;
//                
//                 
//                if (!fs.existsSync(file_lock)) {  //file is locked
//                        fs.writeFileSync(file_lock, JSON.stringify(existingData, null, 2));
//                        //rename postFile_lock_postId.json to  postFile.json
//                    
//                    }
//                else
//                {
//                    const fileContent = fs.readFileSync(file_lock, 'utf-8');
//                        postSqData = JSON.parse(fileContent);
//                        fs.writeFileSync(file_lock, JSON.stringify(existingData, null, 2));                    
//                }
                
                
                // Send back the updated data to frontend
                const newFiles = req.files; //new uploaded files
//                console.log("after fs.writeFileSync formData", formData);
                const finalFiles = {
                    file: newFiles.file || {
                        originalname: formData.existing_file_original,
                        filename: formData.existing_file_name,
                        path: formData.existing_file_path,
                        url: formData.existing_file_original
                    },
                    fileImg: newFiles.fileImg || {
                        originalname: formData.existing_fileImg_original,
                        filename: formData.existing_fileImg_name,
                        path: formData.existing_fileImg_path,
                        url: formData.existing_fileImg_original
                    },
                    fileVideo: newFiles.fileVideo || {
                        originalname: formData.existing_fileVideo_original,
                        filename: formData.existing_fileVideo_name,
                        path: formData.existing_fileVideo_path,
                        url: formData.existing_fileVideo_original
                    }
                };
//                console.log("after fs.writeFileSync newFiles", newFiles);
//                console.log("after fs.writeFileSync finalFiles", finalFiles);

                res.json({
                    message: 'Record added successfully',
                    success: true,
                    data: existingData,
                    files: finalFiles
                });
//    console.log(' bye bye ');
//    console.log(' files ', finalFiles);
//    console.log(' bye ');
                //res.send('<p>' + 'Record added successfully' + '</p>');

            } catch (err) {
                res.status(500).json({sucess: false,
                    error: 'File/database error',
                    details: err.message});

            }

        });

console.log("/addPostAsync");
app.post('/addPostAsync', upload.fields([{name: 'file', maxCount: 1},
    {name: 'fileImg', maxCount: 1},
    {name: 'fileVideo', maxCount: 1}]),
        async function (req, res) {
            console.log("Got a POST request for the addPostAsync");
    let v_timestamp_last = Date.now();
    let v_totaltime = 0;
    //console.log('v_timestamp ' + v_timestamp_last);

            var records = req.body; // should be an array
            var formData = req.body; // text + hidden fields
            var userData = req.body;

            if (!Array.isArray(records)) {
                records = [records];
            }

//            console.log("records:", records);
            if (records.length === 0) {
                return res.status(400).json({error: 'No records provided'});
            }

            try {

                // Read existing file (or start empty if not found)
                let existingData = {};

                //if (fs.exists(filePath)) {
//                    const fileContent = await fs.readFile(filePath, 'utf-8');
//                    existingData = JSON.parse(fileContent);
                    //console.log("existingData :", existingData);
                    //console.log("records :", records);
                //}

//                const fileContent = await readIfExists(filePath);
//                if (!fileContent === null)
//                {
//                    existingData = JSON.parse(fileContent);
//                }

                if (!await existsAsync(filePath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }

                const fileContent = await fs.readFile(filePath, 'utf-8');
                existingData = JSON.parse(fileContent);


        let v_date_now = Date.now();
        let v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('v_totaltime 2- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );


                const file = req.files.file || null;
                const fileImg = req.files.fileImg || null;
                const fileVideo = req.files.fileVideo || null;


                // Append new records into existingData
                for (const record of records) {
                    //obtain seq number post_sq.json
                    // Read existing file (or start empty if not found)
                    let postSqData = {};
                    let postSqId = 1;

                    //if (fs.exists(fileSqPath)) {
//                        const fileSqContent = await fs.readFile(fileSqPath, 'utf-8');
//                        postSqData = JSON.parse(fileSqContent);
//                        postSqId = postSqData.sq;
//                        postSqData.sq = postSqId + 1;
//                        fs.writeFileSync(fileSqPath, JSON.stringify(postSqData, null, 2));
//                        await fs.writeFile(fileSqPath, JSON.stringify(postSqData, null, 2)); //async update
                        
                    //}
                    

                    
                    //console.log('fileSqPath  ' + fileSqPath);
                if (!await existsAsync(fileSqPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }

        let v_date_now = Date.now();
        let v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('v_totaltime 3- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );

                const fileSqContent = await fs.readFile(fileSqPath, 'utf-8');
                postSqData = JSON.parse(fileSqContent);
                
                postSqId = postSqData.sq;
                postSqData.sq = postSqId + 1;
                await fs.writeFile(fileSqPath, JSON.stringify(postSqData, null, 2));
                 console.log('postSqId x ' + postSqId);   
                    
//                    const fileSqContent = await readIfExists(fileSqPath);
//                    if (!fileSqContent === null)
//                    {
//                        postSqData = JSON.parse(fileSqContent);
//                        postSqId = postSqData.sq;
//                        postSqData.sq = postSqId + 1;
//                        await fs.writeFile(fileSqPath, JSON.stringify(postSqData, null, 2)); //async update
//                    }

//                    const addThisData = record;
//                    existingData.push(addThisData);
                    
        v_date_now = Date.now();
        v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('v_totaltime 4- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );

                    existingData[postSqId] = record;
                    //console.log('postSqId ' + postSqId);
                    existingData[postSqId].id = postSqId;
                    existingData[postSqId].timestamp = Date.now();
                    existingData[postSqId].dateCreated = new Date(existingData[postSqId].timestamp);
//                    existingData[postSqId].dateCreated = dayjs.existingData[postSqId].timestamp.format('YYYY/MM/DD HH:MM:SS');
  //                  existingData[postSqId].dateCreated = usFormatter.format(existingData[postSqId].timestamp);
                   // existingData[postSqId].dateCreated = fullFormatter.format(existingData[postSqId].timestamp);
                    
                    existingData[postSqId].files = {
                        file: file ? {originalname: file[0].originalname,
                            filename: file[0].filename,
                            path: `../uploads/${file[0].filename}`,
                            size: file[0].size,
                            type: file[0].mimetype}
                        : null,
                        fileImg: fileImg ? {originalname: fileImg[0].originalname,
                            filename: fileImg[0].filename,
                            path: `../uploads/${fileImg[0].filename}`,
                            size: fileImg[0].size,
                            type: fileImg[0].mimetype}
                        : null,
                        fileVideo: fileVideo ? {originalname: fileVideo[0].originalname,
                            filename: fileVideo[0].filename,
                            path: `../uploads/${fileVideo[0].filename}`,
                            size: fileVideo[0].size,
                            type: fileVideo[0].mimetype}
                        : null
                    };

                    //const userData = record;
                    //existingData.push(userData);
                }
                // Write back to file
//                fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));
        v_date_now = Date.now();
        v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('v_totaltime 5- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );

                await fs.writeFile(filePath, JSON.stringify(existingData, null, 2)); //async update
                
         v_date_now = Date.now();
         v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('v_totaltime 6- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );
                
//                console.log("after fs.writeFileSync ", req.files);
//                const file_lock = filePath_lock; // + postSqId;
//                
//                setInterval(() => {
//	  
//                    if (!fs.existsSync(file_lock)) {  //file is locked
//                        fs.writeFileSync(file_lock, JSON.stringify(existingData, null, 2));
//                        //rename postFile_lock_postId.json to  postFile.json
//                        process.exit(1);
//                        } 
//                }, 50); //setInterval time = 50ms


                
                // Send back the updated data to frontend
                const newFiles = req.files; //new uploaded files
//                console.log("after fs.writeFileSync formData", formData);
                const finalFiles = {
                    file: newFiles.file || {
                        originalname: formData.existing_file_original,
                        filename: formData.existing_file_name,
                        path: formData.existing_file_path,
                        url: formData.existing_file_original
                    },
                    fileImg: newFiles.fileImg || {
                        originalname: formData.existing_fileImg_original,
                        filename: formData.existing_fileImg_name,
                        path: formData.existing_fileImg_path,
                        url: formData.existing_fileImg_original
                    },
                    fileVideo: newFiles.fileVideo || {
                        originalname: formData.existing_fileVideo_original,
                        filename: formData.existing_fileVideo_name,
                        path: formData.existing_fileVideo_path,
                        url: formData.existing_fileVideo_original
                    }
                };
//                console.log("after fs.writeFileSync newFiles", newFiles);
//                console.log("after fs.writeFileSync finalFiles", finalFiles);

         v_date_now = Date.now();
         v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('apv_totaltime 7- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed ); //first try 8ms 12ms 16ns

                res.json({
                    message: 'Record added successfully',
                    success: true,
                    data: existingData,
                    files: finalFiles
                });
//    console.log(' bye bye ');
//    console.log(' files ', finalFiles);
//    console.log(' bye ');
                //res.send('<p>' + 'Record added successfully' + '</p>');

            } catch (err) {
                res.status(500).json({sucess: false,
                    error: 'File/database error',
                    details: err.message});

            }

        });


app.get('/getPosts/:id', async function  (req, res) {
    console.log("Got a GET request for /getPosts");
    //res.send('Page Listing');
    let v_timestamp_last = Date.now();
    let v_totaltime = 0;
    //console.log('v_timestamp ' + v_timestamp_last);
    // Read existing file (or start empty if not found)
    let existingData = {};
    let sortedData = {};
    const id = req.params.id.trim();
    try {
    //if (fs.existsSync(filePath)) {
     //   console.log("filePath " + filePath);
        const fileContent =  await fs.readFile(filePath, 'utf-8',
                function (err, data) {
                    console.log(data);
                    res.end(data);
                });



        existingData = JSON.parse(fileContent);
        let v_date_now = Date.now();
        let v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('v_totaltime 2- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );
        

        var post = existingData[id];
        if (!post)  {
          //  console.log( ' not found error ');
            return res.status(404).json({success: false, message: `existingData${id} not found`});
        }
        delete existingData[id];  
        v_date_now = Date.now();
        v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('v_totaltime 3- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );

        
        //console.log("existingData 0 " + existingData[0].id);
        //sortedData = [existingData];
        //console.log("sortedData " + Object.keys(sortedData).length);
        let recordsArray = Array.isArray(existingData) ? existingData : Object.values(existingData || {});
        v_date_now = Date.now();
        v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('v_totaltime 4- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );
        
        sortedData = [...recordsArray].reverse();
        //sortedData = existingData; //[...recordsArray].reverse();
        

        v_date_now = Date.now();
        v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('v_totaltime 5- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );
        
        
       // console.log("fileImg", "fileImg" in sortedData);
        //console.log("sortedData 2" + sortedData[0].id);
    //}
    
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }
    // Send back the updated data to frontend
    res.json({
        message: 'Records read successfully',
        count: Object.keys(existingData).length,
        keys: Object.keys(sortedData),
        data: sortedData
    });
    //console.log('bye');
});

app.get('/getPosts', async function  (req, res) {
    console.log("Got a GET request for /getPosts");
    //res.send('Page Listing');
    let v_timestamp_last = Date.now();
    let v_totaltime = 0;
    console.log('v_timestamp ' + v_timestamp_last);
    
    const {postType, postClass} = req.query;

    // Read existing file (or start empty if not found)
    let existingData = {};
    let sortedData = {};
    
    const params = {
                postType : req.query.postType ? req.query.postType  : undefined,
                postClass : req.query.postClass ? req.query.postClass : undefined,
        };
    
    
    try {
    //if (fs.existsSync(filePath)) {
     //   console.log("filePath " + filePath);
        const fileContent =  await fs.readFile(filePath, 'utf-8');

        //const fileContent = fs2.readFile(filePath, 'utf-8');
                
        console.log("filePath " + filePath );

// If it's not already an array, convert object into array of {identifier, ...fields}
//  if (!Array.isArray(records)) {
//    records = Object.entries(records).map(([key, value]) => ({
//      user: key,   // preserve "user1", "user2", "user3"
//      name: value.name,
//      password: value.password,
//      profession: value.profession,
//      id: value.id
//     //...value           // include the actual user fields
//    }));
//  }
        existingData = JSON.parse(fileContent);
     

    // console.log("existingData " + existingData["19"].id );   
        const posts = Array.isArray(existingData) ? existingData : Object.values(existingData || {});
        const results = filterPosts(posts, params);
        
        let v_date_now = Date.now();
        let v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('v_totaltime 2- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );
        
        //console.log("existingData 0 " + existingData[0].id);
        //sortedData = [existingData];
        console.log("results " + results.length);

//        recordsArray = Array.isArray(existingData) ? existingData : Object.values(existingData || {});
        
        recordsArray = Array.isArray(results) ? results : Object.values(results || {});
        v_date_now = Date.now();
        v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('v_totaltime 3- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );

        sortedData = [...recordsArray].reverse();
        v_date_now = Date.now();
        v_timelapsed = v_date_now - v_timestamp_last;
        v_timestamp_last = v_timestamp_last + v_timelapsed;
        v_totaltime = v_totaltime + v_timelapsed;
        //console.log('pv_totaltime 4- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );
        
     //   console.log("fileImg", "fileImg" in sortedData);
        //console.log("sortedData 2" + sortedData[0].id);
    //}
    
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }
    // Send back the updated data to frontend
    res.json({
        message: 'Records read successfully',
        count: Object.keys(existingData).length,
        keys: Object.keys(sortedData),
        data: sortedData
    });
    console.log('bye');
});

app.get('/search', async function  (req, res) {
    console.log("Got a GET request for /search");
    //res.send('Page Listing');
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    let sortedData = {};
    
    try {

        const searchTerm = (req.query.q || '').trim().toLowerCase();
        
//        if (!searchTerm) { 
//            return res.json([]);
//        }; //empty search = empty results
        
        const fileContent =  await fs.readFile(filePath, 'utf-8');
        

        existingData = JSON.parse(fileContent);
        let posts = existingData;
        
    if (posts.length === 0) {
      return res.status(400).json({ error: 'No records provided' });
    }
    else if (posts.length === 1) {
    //If it's a single object, wrap it in an array
      if (!Array.isArray(posts)) {
          posts = [posts];
          existingData = posts;
      }
    }
    else
    {
      // If it's not already an array, convert object into array of {identifier, ...fields}
      if (!Array.isArray(posts)) {
        posts = Object.entries(posts).map(([key, value]) => ({
        id: key,   // preserve "user1", "user2", "user3"
        name: value.name,
        userId: value.userId,
        userIdPic: value.userIdPic,
        title: value.title,
        texts: value.texts,
        timestamp: value.timestamp,
        dateCreated: value.dateCreated,
        files: { file: value.files.file, fileImg: value.files.fileImg, fileVideo: value.files.fileVideo }
        
        //...value           // include the actual user fields
        }));
        existingData = posts;
      }
   }
        
        
//        if (!Array.isArray(posts)) {
//            console.error('posts is Not array:', posts);
//            return res.status(500).json({ error: 'Data format error' });
//        }
  
            
        
        //filter titles (case insensitive)
        const results = posts.filter(post => post.title?.toLowerCase().includes(searchTerm));
        if (!searchTerm) { 
            const results = posts;
        }
        else {
            const results = posts.filter(post => post.title?.toLowerCase().includes(searchTerm));
        }; //empty search = empty results
        

        //console.log("existingData 0 " + existingData[0].id);
        //sortedData = [existingData];
        //console.log("sortedData " + Object.keys(sortedData).length);
//        recordsArray = Array.isArray(existingData) ? existingData : Object.values(existingData || {});
        recordsArray = Array.isArray(results) ? results : Object.values(results || {});

        sortedData = [...recordsArray].reverse();

    // Send back the updated data to frontend
    res.json({
        message: 'Records read successfully',
        count: Object.keys(results).length,
        keys: Object.keys(sortedData),        
        data: sortedData
    });

        
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }
    console.log('bye');
});



app.get('/getPostsAndReponses', async function  (req, res) {
    console.log("Got a GET request for /getPosts");
    //res.send('Page Listing');
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    let sortedData = {};
    
    try {
    //if (fs.existsSync(filePath)) {
      //  console.log("filePath " + filePath);
        const fileContent =  await fs.readFile(filePath, 'utf-8');

        //const fileContent = fs2.readFile(filePath, 'utf-8');
                
        //console.log("fileContent " + fileContent + ' ' + Object.keys(existingData).length);

// If it's not already an array, convert object into array of {identifier, ...fields}
//  if (!Array.isArray(records)) {
//    records = Object.entries(records).map(([key, value]) => ({
//      user: key,   // preserve "user1", "user2", "user3"
//      name: value.name,
//      password: value.password,
//      profession: value.profession,
//      id: value.id
//     //...value           // include the actual user fields
//    }));
//  }
        existingData = JSON.parse(fileContent);
        
        const id = req.params?.id || null;
       // console.log("param id  " + id);

        postResponse = existingData[id];
        //console.log("postResponse  " + [postResponse.responses.comments].length);
        if (!postResponse)  {
          //  console.log( ' not found error ');
            return res.status(404).json({success: false, message: `postResponseId ${id} not found`});
        }

        //console.log("existingData 0 " + existingData[0].id);
        //sortedData = [existingData];
        //console.log("sortedData " + Object.keys(sortedData).length);
        recordsArray = Array.isArray(existingData) ? existingData : Object.values(existingData || {});
        sortedData = [...recordsArray].reverse();
        //console.log("fileImg", "fileImg" in sortedData);
        //console.log("sortedData 2" + sortedData[0].id);
    //}
    
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }
    // Send back the updated data to frontend
    res.json({
        message: 'Records read successfully',
        count: Object.keys(existingData).length || 0,
        data: sortedData,
        views: postResponse.responses.views.length || 0,
        likes: postResponse.responses.likes.length || 0,
        dislikes: postResponse.responses.dislikes.length || 0
        
    });
   // console.log('bye');
});

app.get('/getUserPic/:userId', async function  (req, res) {
    console.log("Got a GET request for /getUserPic");
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    const id = req.params.userId.trim();
    try {
      //  console.log("id " + id);
//        const fileContent =  await fs.readFileSync(fileUserPath, 'utf-8');
//        existingData = JSON.parse(fileContent);
        //const fileUserPath = "http://localhost:3100/UseTheApp/backend/filerecs/user/userfile.json";
//        console.log('fileUserPath ' );
        //const fileUserPath = "E:/postitpage.git/UseTheApp/backend/filerecs/user/userfile.json";
          
  const fileUserPath = "http://192.168.1.148:3100/backend/filerecs/user/userfile.json";
      //  console.log('fileUserPath ' + fileUserPath); 
        
  //      console.log('fileUserPath ' + fileUserPath);
        //if (fs.exists(fileUserPath)) {
//                    const fileContent = await fs.readFile(fileUserPath, 'utf-8');
//                    console.log('fileContent ' + fileContent);
//                    existingData = JSON.parse(fileContent);
        //      }
 //console.log(' fileUserPath ' + fileUserPath);
                if (!await existsAsync(fileUserPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }
                
                //console.log(' fileUserPath 2' + fileUserPath);
                const fileContent = await fs.readFile(fileUserPath, 'utf-8');
                existingData = JSON.parse(fileContent);
                    

//                const fileContent = await readIfExists(fileUserPath);
//                if (!fileContent === null)
//                {
//                    existingData = JSON.parse(fileContent);
//                }

//console.log( ' user id ' + id + ' ' + existingData);
//console.log( ' user ' + existingData.userId + ' ' + existingData.files?.fileImg?.path);
        var user = existingData[id];
        //console.log( ' user ' + user.userId + ' ' + user.files?.fileImg?.path);
        if (!user)  {
        //    console.log( ' not found error ');
            return res.status(404).json({success: false, message: `existingData[${id}] not found`});
        }

        //console.log( ' user ' + user.userId + ' ' + user.files?.fileImg?.path);

    }
    catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Load failed'});
            }
    // Send back the updated data to frontend
    res.json({
        message: 'Records read successfully',
        success: true,
        user: user
    });
  //  console.log('bye' + user.files.fileImg.path);
});

app.get('/getPersonPic/:userId', async function  (req, res) {
    console.log("Got a GET request for /getUserPic");
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    const id = req.params.userId.trim();
    try {
      //  console.log("id " + id);
//        const fileContent =  await fs.readFileSync(fileUserPath, 'utf-8');
//        existingData = JSON.parse(fileContent);
        //const fileUserPath = "http://localhost:3100/backend/filerecs/user/userfile.json";
//        console.log('fileUserPath ' );
        //const fileUserPath = "E:/themasterpage.git/UseTheApp/backend/filerecs/user/userfile.json";
          
  const fileUserPath = "http://localhost:3100/backend/filerecs/user/userfile.json";
      //  console.log('fileUserPath ' + fileUserPath); 
        
  //      console.log('fileUserPath ' + fileUserPath);
        //if (fs.exists(fileUserPath)) {
//                    const fileContent = await fs.readFile(fileUserPath, 'utf-8');
//                    console.log('fileContent ' + fileContent);
//                    existingData = JSON.parse(fileContent);
        //      }
 //console.log(' fileUserPath ' + fileUserPath);
                if (!await existsAsync(fileUserPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }
                
                //console.log(' fileUserPath 2' + fileUserPath);
                const fileContent = await fs.readFile(fileUserPath, 'utf-8');
                existingData = JSON.parse(fileContent);
                    

//                const fileContent = await readIfExists(fileUserPath);
//                if (!fileContent === null)
//                {
//                    existingData = JSON.parse(fileContent);
//                }

console.log( ' user id ' + id + ' ' + existingData);
//console.log( ' user ' + existingData.userId + ' ' + existingData.files?.fileImg?.path);
        var user = existingData[id];
        //console.log( ' user ' + user.userId + ' ' + user.files?.fileImg?.path);
        if (!user)  {
        //    console.log( ' not found error ');
            return res.status(404).json({success: false, message: `existingData[${id}] not found`});
        }

        console.log( ' user ' + user.userId + ' ' + user.files?.fileImg?.path);

    }
    catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Load failed'});
            }
    // Send back the updated data to frontend
    res.json({
        message: 'Records read successfully',
        success: true,
        user: user
    });
  //  console.log('bye' + user.files.fileImg.path);
});

console.log("/addComment");
app.post('/addComment/:id', 
        async function (req, res) {
            console.log("Got a POST request for the homepage...");

//            var records = req.body; // should be an array
            //var formData = req.body; // text + hidden fields
//            console.log("formData "  + req.body.commentTexts + " " + req.body.user); 
            //console.log("formData 2" + formData.postId ); 
            //var userData = req.body;

            try {

                // Read existing file (or start empty if not found)
                let existingData = {};
                let postResponse = {};
                const id = req.params?.id || null;

                //if (fs.existsSync(filePostReponsesPath)) {
//                    const fileContent = await fs.readFile(filePostReponsesPath, 'utf-8');
//                    existingData = JSON.parse(fileContent);
                //}

//                const fileContent = await readIfExists(filePostReponsesPath);
//                if (!fileContent === null)
//                {
//                    existingData = JSON.parse(fileContent);
//                }

                if (!await existsAsync(filePostReponsesPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }

                const fileContent = await fs.readFile(filePostReponsesPath, 'utf-8');
                existingData = JSON.parse(fileContent);
                
                
                //console.log("body id  " + req.body.postId);
                //postResponse[id] = existingData[id];
                //console.log('postResponse ' + postResponse); 
//                if (!postResponse)  {
//                    console.log( ' not found error ');
//                    return res.status(404).json({success: false, message: `postResponseId ${id} not found`});
//                }
//                console.log( `postResponseId ${id} ${records.length}`);

                let postReponsesSqData = {};
                let postReponsesSqId = 0;
//console.log( ' if (fs.existsSync(filePostReponsesSqPath)) ');
                //if (fs.exists(filePostReponsesSqPath)) {
//                    const filePostReponsesSqContent = await fs.readFile(filePostReponsesSqPath, 'utf-8');
//                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
//                    postReponsesSqId = postReponsesSqData.sq;
//                    postReponsesSqData.sq = postReponsesSqId + 1;
//                    fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));
//                console.log("existingData :", existingData);
//                console.log("records :", records);
                //}
//                else
//                {
//                    let postReponsesSqData = {};
//                    let postReponsesSqId = 1;                   
//                }
//console.log( ' 2if (fs.existsSync(filePostReponsesSqPath)) ');                    

//                const filePostReponsesSqContent = await readIfExists(filePostReponsesSqPath);
//                if (!filePostReponsesSqContent === null)
//                {
//                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
//                    postReponsesSqId = postReponsesSqData.sq;
//                    postReponsesSqData.sq = postReponsesSqId + 1;
//                    fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));
//                }

                if (!await existsAsync(filePostReponsesSqPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }

                const filePostReponsesSqContent = await fs.readFile(filePostReponsesSqPath, 'utf-8');
                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
                    postReponsesSqId = postReponsesSqData.sq;
                    postReponsesSqData.sq = postReponsesSqId + 1;
                    fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));
                

//                console.log('postReponsesSqId ' + postReponsesSqId);
                const newComment = {
                    commentId : postReponsesSqId ,
                    user : req.body.user  ,
                    timestamp: req.body.postTimestamp,
                    dateCreated: req.body.dateCreated,
                    texts : req.body.commentTexts.trim(),
                    idPic : req.body.idPic //formData.texts
                };
//console.log( ' newComment ' + newComment.commentId + ' ' + newComment.texts);                       
//                console.log('newComment ' + newComment.commentId + ' ' + newComment.user + ' ' + newComment.texts + ' ' + newComment.timestamp + ' ' + id); 
//                console.log('newComment 2' );
//                const type = 'comments';
//                const comments = existingData[id]?.responses?.comments || [];
//                comments.push(newComment);

//console.log( ' id ' + id + ' ' + req.body.postBy + ' ' + req.body.title + ' ' + req.body.postTimestamp + ' ' + req.body.vidSrc );
                if (!existingData[id]) {
                    existingData[id] = {
                    postBy: req.body.postBy,
                    title: req.body.title,
                    timestamp: req.body.postTimestamp,
                    dateCreated: req.body.dateCreated,
                    vidSrc: req.body.vidSrc,
                    responses: {comments: [],
                                views: [],
                                likes:  [],
                                dislikes:  []                                
                      }   
                    };
                    
                }
                
//                existingData[id].responses = existingData[id].responses || {};
//                existingData[id].responses.comments = existingData[id].responses.comments || [];
//console.log( ' 2newComment ' + newComment.commentId +  ' ' + newComment.texts);   
//                existingData[id].responses ?? = {};
//                existingData[id].responses.comments ?? = [];
                
                existingData[id].responses?.comments.push(newComment);
             //   console.log('existingData[id] ' + JSON.stringify(existingData)); 


                await fs.writeFile(filePostReponsesPath, JSON.stringify(existingData, null, 2));
            //    console.log('existingData ' + JSON.stringify(existingData)); 


                res.json({
                    message: 'Record added successfully',
                    success: true,
                    data: existingData
 //                   files: finalFiles
                });
    //console.log(' bye bye addComment ' + newComment.commentId);
//    console.log(' files ', finalFiles);
//    console.log(' bye ');
                //res.send('<p>' + 'Record added successfully' + '</p>');

            } catch (err) {
                res.status(500).json({sucess: false,
                    error: 'File/database error',
                    details: err.message});

            }

        });


app.get('/getComments/:id', async function  (req, res) {
    console.log("Got a GET request for /getComments/:id");
    //res.send('Page Listing');
    
    var records = req.body;
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    let postResponse = {};
    
    //let sortedData = {};
    let sortedCommentsNewest = {};
    
//        let count = 0;
//            let views = 0;
//            let likes = 0;
//            let dislikes = 0;

    try {
    //if (fs.existsSync(filePath)) {
        //console.log("filePostReponsesPath " + filePostReponsesPath);
        const fileContent =  await fs.readFile(filePostReponsesPath, 'utf-8');

        existingData = JSON.parse(fileContent); //post_response
        
        
        const id = req.params?.id || null;
        //console.log("param id  " + id);

        postResponse = existingData[id];
        //console.log("postResponse  " + [postResponse.responses.comments].length);
        if (!postResponse)  {
            console.log( ' not found error ');
            return res.status(404).json({success: false,
        message: 'Comments read ',
        count:  0,  //Object.keys(existingData).length, 
        views:  0,
        likes:  0,
        dislikes:  0 });
                //success: false, message: `postResponseId ${id} not found`});
        }
        
        // Append new records into existingData
//        for (const record of records) {
//            existingData[record.id] = record;
//        }
//        let sortedCommentsNewest = [];
//        sortedCommentsNewest = [postResponse.responses.comments || []].sort((a,b) => {
//            return Number(b.timestamp) - Number(a.timestamp);
//        });
        
        
        //console.log("existingData 0 " + existingData[0].id);
        //sortedData = [existingData];
        //console.log("sortedData " + Object.keys(sortedData).length);
        //recordsArray = Array.isArray(existingData.responses.comments) ? existingData.responses.comments : Object.values(existingData.responses.comments || {});
        sortedCommentsNewest = [...postResponse.responses.comments].reverse();
        //console.log("sortedCommentsNewest  " + sortedCommentsNewest);
//        count = postResponse.responses.comments.length;
//        views = postResponse.responses.views.length;
//        likes = postResponse.responses.likes.length;
//        dislikes = postResponse.responses.dislikes.length;
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }
            
            
    // Send back the updated data to frontend
    res.json({
        success: true,
        message: 'Comments read ',
        count: postResponse.responses.comments.length || 0,  //Object.keys(existingData).length, 
        comments: sortedCommentsNewest,
        views: postResponse.responses.views.length || 0,
        likes: postResponse.responses.likes.length || 0,
        dislikes: postResponse.responses.dislikes.length || 0
    });
    //console.log('bye');
});

app.get('/getPostResponses/:id', async function  (req, res) {
    console.log("Got a GET request for /getPostResponses/:id");
    //res.send('Page Listing');
    
  //  var records = req.body;
    
    // Read existing file (or start empty if not found)
    let existingData = {};
    let postResponse = {};
    
    //let sortedData = {};
//    let sortedCommentsNewest = {};
    
//        let count = 0;
//            let views = 0;
//            let likes = 0;
//            let dislikes = 0;

    try {
    //if (fs.existsSync(filePath)) {
        //console.log("filePostReponsesPath " + filePostReponsesPath);
        const fileContent =  await fs.readFile(filePostReponsesPath, 'utf-8');

        existingData = JSON.parse(fileContent); //post_response
        //console.log("existingData  " + existingData);
        
        const id = req.params?.id || null;
        //console.log("param id  " + id);

        
        
        
        postResponse = existingData[id];
        //console.log("postResponse  " + [postResponse.responses.comments].length);
        if (!postResponse)  {
         //   console.log( ' not found error ');
            return res.status(404).json({success: false, message: `postResponseId ${id} not found`});
        }
        
//        var dataToExclude = existingData[id];
//        //console.log("postResponse  " + [postResponse.responses.comments].length);
//        if (!dataToExclude)  {
//            console.log( ' not found error ');
//            return res.status(404).json({success: false, message: `dataToExclude ${id} not found`});
//        } 
//        else 
//        {
//            console.log( ' 2deleted  ' +  id  + existingData[[dataToExclude.postId]].postId );
//            delete existingData[[dataToExclude.postId]].postId;  //exclude from the list of posts
//            
//        }
        
           // console.log("postResponse " + Object.keys([postResponse].length));
            

        //console.log("existingData 0 " + existingData[0].id);
        //sortedData = [existingData];
        //console.log("sortedData " + Object.keys(sortedData).length);
        //recordsArray = Array.isArray(existingData.responses.comments) ? existingData.responses.comments : Object.values(existingData.responses.comments || {});
//        sortedCommentsNewest = [...postResponse.responses.comments].reverse();
//        console.log("sortedCommentsNewest  " + sortedCommentsNewest);
//        count = postResponse.responses.comments.length;
//        views = postResponse.responses.views.length;
//        likes = postResponse.responses.likes.length;
//        dislikes = postResponse.responses.dislikes.length;
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ error: 'Load failed'});
            }
            
            
    // Send back the updated data to frontend
    res.json({
        success: true,
        message: 'Comments read ',
        count: postResponse.responses.comments.length,  //Object.keys(existingData).length,
        postResponseData: postResponse,
        comments: postResponse.responses.comments.length || 0,
        views: postResponse.responses.views.length || 0,
        likes: postResponse.responses.likes.length || 0,
        dislikes: postResponse.responses.dislikes.length || 0
    });
  //  console.log('bye');
});

console.log("/addLike");
app.post('/addLike/:id', 
        async function (req, res) {
            console.log("Got a POST request for the homepage...");

//            var records = req.body; // should be an array
            //var formData = req.body; // text + hidden fields
//            console.log("formData "  + req.body.commentTexts + " " + req.body.user); 
            //console.log("formData 2" + formData.postId ); 
            //var userData = req.body;

            try {

                // Read existing file (or start empty if not found)
                let existingData = {};
                //let postResponse = {};
                const id = req.params?.id || null;

                if (!await existsAsync(filePostReponsesPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }

                const fileContent = await fs.readFile(filePostReponsesPath, 'utf-8');
                existingData = JSON.parse(fileContent);

                //if (fs.existsSync(filePostReponsesPath)) {
                //    const fileContent = await fs.readFile(filePostReponsesPath, 'utf-8');
                //    existingData = JSON.parse(fileContent);
                //}
                //console.log("body id  " + req.body.postId);
                //postResponse[id] = existingData[id];
                //console.log('postResponse ' + postResponse); 
//                if (!postResponse)  {
//                    console.log( ' not found error ');
//                    return res.status(404).json({success: false, message: `postResponseId ${id} not found`});
//                }
//                console.log( `postResponseId ${id} ${records.length}`);

                let postReponsesSqData = {};
                let postReponsesSqId = 1;
//console.log( ' if (fs.existsSync(filePostReponsesSqPath)) ');
                //if (fs.exists(filePostReponsesSqPath)) {
//                    const filePostReponsesSqContent = await fs.readFile(filePostReponsesSqPath, 'utf-8');
//                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
//                    postReponsesSqId = postReponsesSqData.sq;
//                    postReponsesSqData.sq = postReponsesSqId + 1;
//                    await fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));
//                console.log("existingData :", existingData);
//                console.log("records :", records);
                //}

//                const filePostReponsesSqContent = await readIfExists(filePostReponsesSqPath);
//                if (!filePostReponsesSqContent === null)
//                {
//                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
//                    postReponsesSqId = postReponsesSqData.sq;
//                    postReponsesSqData.sq = postReponsesSqId + 1;
//                    await fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));
//                }

                if (!await existsAsync(filePostReponsesSqPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }

                const filePostReponsesSqContent = await fs.readFile(filePostReponsesSqPath, 'utf-8');
                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
                    postReponsesSqId = postReponsesSqData.sq;
                    postReponsesSqData.sq = postReponsesSqId + 1;
                    await fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));


                if (!existingData[id]) {
                    existingData[id] = {
                    postBy: req.body.postBy,
                    title: req.body.title,
                    timestamp: req.body.postTimestamp,
                    dateCreated: req.body.dateCreated,                    
                    //timestamp: Date.now(), //req.body.postTimestamp,
                    //dateCreated = new Date(timestamp),
                    responses: {comments: [],
                                views: [],
                                likes:  [],
                                dislikes:  []                                
                      }   
                    };
                    
                }


//                console.log('postReponsesSqId ' + postReponsesSqId);
                const newLike = {
                    likeId : postReponsesSqId ,
                    user : req.body.user  ,
                    timestamp: req.body.postTimestamp,
                    dateCreated: req.body.dateCreated
                    
                };
                
                existingData[id].responses?.likes.push(newLike);
                //console.log('existingData[id] ' + JSON.stringify(existingData)); 

//                    existingData[id].responses?.comments[] = record;
//                    console.log('postSqId ' + postSqId);
//                    existingData[postSqId].id = postSqId;
//                    existingData[postSqId].timestamp = Date.now();
                
                //data[postId]?.responses?[type].push(entry);
                //existingData[id]postResponse.responses?.comments.push(newComment);
                //(postResponse.responses.comments || (postResponse.responses.comments = [])).push(newComment);
                //console.log('postResponse.responses?.comments ' + postResponse.responses.comments[0]);
  //              console.log('postResponse.responses?.comments.push(newComment) ' + newComment);
                await fs.writeFile(filePostReponsesPath, JSON.stringify(existingData, null, 2));
              //  console.log('existingData ' + JSON.stringify(existingData)); 


                res.json({
                    message: 'Record added successfully',
                    success: true,
                    data: existingData
 //                   files: finalFiles
                });
    //console.log(' bye bye addComment ' + newComment.commentId);
//    console.log(' files ', finalFiles);
//    console.log(' bye ');
                //res.send('<p>' + 'Record added successfully' + '</p>');

            } catch (err) {
                res.status(500).json({sucess: false,
                    error: 'File/database error',
                    details: err.message});

            }

        });

console.log("/addDislike");
app.post('/addDislike/:id', 
        async function (req, res) {
            console.log("Got a POST request for the homepage...");

            try {

                // Read existing file (or start empty if not found)
                let existingData = {};
                //let postResponse = {};
                const id = req.params?.id || null;

                //if (fs.exists(filePostReponsesPath)) {
//                    const fileContent = await fs.readFile(filePostReponsesPath, 'utf-8');
//                    existingData = JSON.parse(fileContent);
                //}

                if (!await existsAsync(filePostReponsesPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }

                const fileContent = await fs.readFile(filePostReponsesPath, 'utf-8');
                existingData = JSON.parse(fileContent);


                let postReponsesSqData = {};
                let postReponsesSqId = 1;
//console.log( ' if (fs.existsSync(filePostReponsesSqPath)) ');
//                if (fs.exists(filePostReponsesSqPath)) {
//                    const filePostReponsesSqContent = await fs.readFile(filePostReponsesSqPath, 'utf-8');
//                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
//                    postReponsesSqId = postReponsesSqData.sq;
//                    postReponsesSqData.sq = postReponsesSqId + 1;
//                    await fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));
////                console.log("existingData :", existingData);
////                console.log("records :", records);
//                }

//                const filePostReponsesSqContent = await readIfExists(filePostReponsesSqPath);
//                if (!filePostReponsesSqContent === null)
//                {
//                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
//                    postReponsesSqId = postReponsesSqData.sq;
//                    postReponsesSqData.sq = postReponsesSqId + 1;
//                    await fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));
//                }

                if (!await existsAsync(filePostReponsesSqPath))
                {
                    return res.status(404).json({error: 'Datfile not found'});
                }

                const filePostReponsesSqContent = await fs.readFile(filePostReponsesSqPath, 'utf-8');
                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
                    postReponsesSqId = postReponsesSqData.sq;
                    postReponsesSqData.sq = postReponsesSqId + 1;
                    await fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));


                if (!existingData[id]) {
                    existingData[id] = {
                    postBy: req.body.postBy,
                    title: req.body.title,
                    timestamp: req.body.postTimestamp,
                    dateCreated: req.body.dateCreated,
                    responses: {comments: [],
                                views: [],
                                likes:  [],
                                dislikes:  []                                
                      }   
                    };
                    
                }

//                console.log('postReponsesSqId ' + postReponsesSqId);
                const newDislike = {
                    DislikeId : postReponsesSqId ,
                    user : req.body.user  ,
                    timestamp: req.body.postTimestamp,
                    dateCreated: req.body.dateCreated,
                    
                    
                };
                
                existingData[id].responses?.dislikes.push(newDislike);
                //console.log('existingData[id] ' + JSON.stringify(existingData)); 

//                    existingData[id].responses?.comments[] = record;
//                    console.log('postSqId ' + postSqId);
//                    existingData[postSqId].id = postSqId;
//                    existingData[postSqId].timestamp = Date.now();
                
                //data[postId]?.responses?[type].push(entry);
                //existingData[id]postResponse.responses?.comments.push(newComment);
                //(postResponse.responses.comments || (postResponse.responses.comments = [])).push(newComment);
                //console.log('postResponse.responses?.comments ' + postResponse.responses.comments[0]);
  //              console.log('postResponse.responses?.comments.push(newComment) ' + newComment);
                await fs.writeFile(filePostReponsesPath, JSON.stringify(existingData, null, 2));
                //console.log('existingData ' + JSON.stringify(existingData)); 


                res.json({
                    message: 'Record added successfully',
                    success: true,
                    data: existingData
 //                   files: finalFiles
                });
    //console.log(' bye bye addComment ' + newComment.commentId);
//    console.log(' files ', finalFiles);
//    console.log(' bye ');
                //res.send('<p>' + 'Record added successfully' + '</p>');

            } catch (err) {
                res.status(500).json({sucess: false,
                    error: 'File/database error',
                    details: err.message});

            }

        });

console.log("/addView");
app.post('/addView/:id', 
        async function (req, res) {
            console.log("Got a POST request for the homepage...");
            const user = req.body.user;
            const newView = {};
            try {

                // Read existing file (or start empty if not found)
                let existingData = {};
                //let postResponse = {};
                const id = req.params?.id || null;

                //if (fs.exists(filePostReponsesPath)) {
//                    const fileContent = await fs.readFile(filePostReponsesPath, 'utf-8');
//                    existingData = JSON.parse(fileContent);
                //}
                
                if (!await existsAsync(filePostReponsesPath))
                {
                    return res.status(404).json({error: 'Data file not found'});
                }

                const fileContent = await fs.readFile(filePostReponsesPath, 'utf-8');
                existingData = JSON.parse(fileContent);

                
//console.log(`newView 0! id ${id}`);
                let postReponsesSqData = {};
                let postReponsesSqId = 1;
//console.log( ' if (fs.existsSync(filePostReponsesSqPath)) ');
                //if (fs.exists(filePostReponsesSqPath)) {
//                    const filePostReponsesSqContent = await fs.readFile(filePostReponsesSqPath, 'utf-8');
//                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
//                    postReponsesSqId = postReponsesSqData.sq;
//                    postReponsesSqData.sq = postReponsesSqId + 1;
//                    fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));
//                console.log("existingData :", existingData);
//                console.log("records :", records);
                //}
                
//                const filePostReponsesSqContent = await readIfExists(filePostReponsesSqPath);
//                if (!filePostReponsesSqContent === null)
//                {
//                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
//                    postReponsesSqId = postReponsesSqData.sq;
//                    postReponsesSqData.sq = postReponsesSqId + 1;
//                    await fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));
//                }
                
                if (!await existsAsync(filePostReponsesSqPath))
                {
                    return res.status(404).json({error: 'Data file not found'});
                }

                const filePostReponsesSqContent = await fs.readFile(filePostReponsesSqPath, 'utf-8');
                    postReponsesSqData = JSON.parse(filePostReponsesSqContent);
                    postReponsesSqId = postReponsesSqData.sq;
                    postReponsesSqData.sq = postReponsesSqId + 1;
                    await fs.writeFile(filePostReponsesSqPath, JSON.stringify(postReponsesSqData, null, 2));
                

 //console.log('newView 0' + postReponsesSqId  + ' ' + req.body.user  + ' ' + id);
 //console.log(`newView 00 ${user}`  );
//                console.log('postReponsesSqId ' + postReponsesSqId);
//                const newView = {
//                    viewId : postReponsesSqId ,
//                    user : user  ,
//                    timestamp : Date.now() 
//                    
//                };
                
                if (!existingData[id]) {
                    existingData[id] = {
                    postBy: req.body.postBy,
                    title: req.body.title,
                    timestamp: req.body.postTimestamp,
                    dateCreated: req.body.dateCreated,
                    responses: {comments: [],
                                views: [],
                                likes:  [],
                                dislikes:  []                                
                      }   
                    };
                    
                }


                newView.user = user;
                newView.viewId = postReponsesSqId;
                newView.timestamp = Date.now();
                newView.dateCreated = new Date(newView.timestamp);
                //alert('newView ' + newView);
                //console.log('newView 1' + newView + ' '  + id);
                existingData[id].responses?.views.push(newView);
                
                await fs.writeFile(filePostReponsesPath, JSON.stringify(existingData, null, 2));
                //console.log('existingData ' + JSON.stringify(existingData)); 
                //console.log('newView 2' + newView);

                res.json({
                    message: 'Record added successfully',
                    success: true,
                    data: existingData
 //                   files: finalFiles
                });
    //console.log(' bye bye addComment ' + newComment.commentId);
//    console.log(' files ', finalFiles);
//    console.log(' bye ');
                //res.send('<p>' + 'Record added successfully' + '</p>');

            } catch (err) {
                res.status(500).json({sucess: false,
                    error: 'File/database error',
                    details: err.message});

            }

        });



console.log('app.listen');
app.listen(PORT, () => {
    console.log(`Server running at http://192.168.1.148:${PORT}`);
});