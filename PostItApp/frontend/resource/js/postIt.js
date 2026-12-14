    	   //replace eoth your render backend url 
           //const BACKEND_URL = "http://localhost:3000/";
            //const BACKEND_URL = "";
            
          const BACKEND_URL = "https://postitapp-76uq.onrender.com"; //"https://post-it-hdoy.onrender.com";
			//const user = document.getElementById("user").value;
            const urlParams = new URLSearchParams(window.location.search);
            let postTexts = urlParams.get('postTexts');            
            let postId = urlParams.get('postId'); 
            let postImgSrc = urlParams.get('imgSrc'); 
            
            
            
            var userJSON = urlParams.get('userData');
            const user = JSON.parse(decodeURIComponent(userJSON));
//            alert ("appUser = user.user; " + user.user);
           // alert (' userJSON postit ' + userJSON);
            let appUser = user.user;
           

            
            //let appUser = ""; //urlParams.get('userData'); //|| "rolando";

//                const STORAGE_KEY = "PASS_USERDATA";
//                const storedData = sessionStorage.getItem(STORAGE_KEY);
//                if (storedData) {
//                 alert ("appUser 0");
//                    let user = JSON.parse(storedData).login;
//                    appUser = user.user;
//                    alert ("appUser 1");
//                } else {
//                 alert ("appUser 2");
//             }

            const filterTypeField = document.getElementById("filterType");				
           
           
            //alert(appUser..keys());            
            //user detail
            const idField = document.getElementById("id");				
            //const timestampField = document.getElementById("timestamp");
            const nameField = document.getElementById("name");
            const userField = document.getElementById("userId");
            const textsField = document.getElementById("texts");
            const titleField = document.getElementById("title");
            const timestampField = document.getElementById("timestamp");
            const userIdPicField = document.getElementById("userIdPic");
            nameField.value = user.name;
            userField.value = user.user;
            //userIdPicField.src = 'http://localhost:3100/uploads/' + user.idPic.filename;
            userIdPicField.src =`https://usetheapp.onrender.com/${user.idPic.path}`; //${user.idPic.path}
            //console.log('userIdPicField.src '+ userIdPicField.src);
            //userIdPicField.src =`/remote-file/${user.idPic.path}`;
            
            //localhost:3300/uploads/1790737395270-catpic.jpg  ../uploads/1790737395270-catpic.jpg
          // alert('user.idPic.path '+ location.pathname + ' ' + user.idPic.path + ' ' + userIdPicField.src);
            const postTypeField = document.getElementById("postType");				
            const postClassField = document.getElementById("postClass");
            
            const urlLinkField = document.getElementById("urlLink");
            			

            const postDateField = document.getElementById("dateCreated");
            
            
            //var nameField.value = appUser;
            
            const outputPostsField = document.getElementById("outputPosts");
            const outputPostField = document.getElementById("outputPost");
            const btnaddPostField = document.getElementById("btnAddPost");

            const fileField = document.getElementById("file");
            const fileNameField = document.getElementById("fileName");
            const fileImgField = document.getElementById("fileImg");
            const fileImgNameField = document.getElementById("fileImgName");
            const fileVideoField = document.getElementById("fileVideo");
            const fileVideoNameField = document.getElementById("fileVideoName");

            const idpicField = document.getElementById("idpic");
            const idVideoField = document.getElementById("idVideo");

//change event file field
            filterTypeField.addEventListener('change', function() {
               //getSelectedType
               const selectedType = getSelectedType();
               if (selectedType !== 'None') 
               { //alert('getSelectedType ' + selectedType);
                    getPosts(selectedType, filterTypeField.value);
                }
                //else alert('selectedType ' + selectedType);
            });

            fileField.addEventListener('change', function() {
               if (this.files.length > 0) {
                  fileNameField.value = this.files[0].name; 
               } 
               else {
                  fileNameField.value = ''; 
               }
            });
            //change event fileImg field
            fileImgField.addEventListener('change', function() {
//alert('this.files.length ', this.files.length);
               if (this.files.length > 0) {
                  //alert('this.files[0].name ');
                  //alert('this.files[0].name ', this.files[0].fieldname);  
                  fileImgNameField.value = this.files[0].name; 
               } 
               else {
                  fileImgNameField.value = ''; 
               }
            });
            //change event fileVideo field
            fileVideoField.addEventListener('change', function() {
               if (this.files.length > 0) {

//                                fileImgNameField.value = data.files.fileImg.originalname;
//                    idpicField.src = data.files.fileImg.path;//fileImgNameField.value; //data.files.fileImg.path;

           //       alert('fileVideoNameField.value this.files[0].name ' + this.files[0].name );
           // alert('this.files.fileVideo[0].path ' + this.files[0].fileVideo.path);                  
           
           
                  fileVideoNameField.value = this.files[0].name; 
                  
//                  alert('fileVideoNameField.value ' + fileVideoNameField.value );
//                  alert('this.files[0].name ' + this.files[0].name); 

//                  idVideoField.src = document.getElementById("existing-fileVideo-path").value; //data.files.fileImg.path;
//                  alert('idVideoField.src ' + idVideoField.src );
//                  alert('existing-fileVideo-path ' + document.getElementById("existing-fileVideo-path").value); 
//
//            
//                  idVideoField.load;
//                  idVideoField.onload = () => alert('video loaded.');
//                  idVideoField.onerror = () => alert('err. ' + idVideoField.src);

                  //idVideoFile.
               } 
               else {
                  fileVideoNameField.value = ''; 
               }
            });
            
            const showPosts = () => {
                setTimeout(() => {
                    getPosts('All', filterTypeField.value);
                    //console.log('I only show once after 5 seconds!');
                }, 0);                
                // Calling setInterval() and passing a function that shows an alert every 5 se  //conds.
                setInterval(() => {
                console.log('I update posts every 5 mins!');
                getPosts('All', filterTypeField.value);
                }, 300000); //50000 = 50ms
            };
            
          
                        
//            window.addEventListener("load", async () => {
//                //console.log('showPosts ');
//                alert('user.user 1 ' + user.user);
//                const userId = user.user;
//                const userPic = await getUserPic2(userId);
//                alert(' userPic ' + userPic);
//                const idPicPath = `http://localhost:3100/${userPic.path}`;
//                alert('idPicPath '+ idPicPath);
//                userIdPicField.src = idPicPath;
//                
//            async function getUserPic2(v_userId) {
//  		try {
//                    alert (`${BACKEND_URL}/getUserPic12/${v_userId}`);
//                    const response = await fetch(`${BACKEND_URL}/getUserPic/${v_userId}`,{
//                        method: 'GET',
//                        headers: { 'Content-Type': 'application/json' }
//                            });
////console.log('response ' + `${BACKEND_URL}/getUserPic/${userId.trim()}`);
//                    const result = response.json();
//                    alert ('result.success ' + result.success);
//                    if (result.success)
//                        {
//                            const fileImg = result.user.files?.fileImg || null;
//                            return fileImg;    
////                            if (fileImg) {
////                           console.log('fileImg.path ' );
////                           console.log('fileImg.path 1' + fileImg.path);
////                                
////                                return fileImg;}
////                            else {
////                            throw new Error(`Data error: ${result.message} `); 
////                             return null ;}
//                        }
//                        else return false;
//                    } catch (err) {
//                    console.error("Load error:", err);
//                    //alert("Error reading file: " + err.message);
//                }                
//            }
//                   
//
//            });
             window.onload = showPosts();

            
           
            //window.onload =  getComments();
//            {
////                idVideoField.src = fileVideoNameField.value;
////                idpicField.src = fileImgNameField.value;
//                
//
//            }; //window.load
//            
//            document.getElementById("userForm").addEventListener('submit', async (e) => {
//                //e.preventDefault();
//                //nameField.value = appUser;
//
//                const formData = new FormData(e.target);
//                try{
//                    const res = await fetch ('${BACKEND_URL}/addPost', {
//                        method: 'POST',
//                        body: formData //
//                    });
//                    alert (' window.location.search ' + window.location.search);
//                                const urlParams = new URLSearchParams(window.location.search);
//            var userJSON = urlParams.get('userData');
//            alert (' userJSON ' + userJSON);
//            const user = JSON.parse(decodeURIComponent(userJSON));
//            alert ("appUser = user.user; " + user.user);
//                    
//                    const result = await res.json();
//           // let appUser = user.user;
//
//
//                    console.log("Saved: ", result);
//                    
//                }
//                catch (err)
//                {
//                    console.error("Error:", err);
//                }
//            });
 
//            window.addEventListener("load", () => {
//                const STORAGE_KEY = "PASS_USERDATA";
//                const storedData = sessionStorage.getItem(STORAGE_KEY);
//                if (storedData) {
//                    const user = JSON.parse(storedData);
//                    alert ("appUser 1");
//                    appUser = user.user;
//                    alert ("appUser " + appUser);
//                }; 
//                sessionStorage.removeItem(STORAGE_KEY);
//                //let appUser = urlParams.get('user') || "rolando";
//                
//                
//                
//             });

            
            async function backToMainPage(e) {
                //alert("event")
                e.preventDefault();
//                userJSON = encodeURIComponent(JSON.stringify(resultData.userData));
                //window.location.href="http://localhost:3300/index.html?userData=" + userJSON; //UseTheApp

//                window.open(`http://localhost:3000/index.html?userData=${userJSON}`,`_self`);
                //window.open(`http://192.168.1.148:3003/index.html`,`_self`);
                window.open(`https://rolandopmarcos.github.io/post-It/index.html`,`_self`);

                

            }

            
            async function getPosts(postType, postClass) {
  		try {
                    
                    //alert('postType ' + postType + ' ' + postClass);
                    const response = await fetch(`${BACKEND_URL}/getPosts?postType=${postType}&postClass=${postClass}`,{
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                            });

                    const result = await response.json();
                    // Render updated data in a table
                    const outputDiv = document.getElementById('outputPosts');
                    //alert(`<h3>${result.message}:  ${result.data.length}</h3>`);
//                    let html = `<h3>${result.message}:  ${result.count}</h3>`;

                    if (result.data.length === 0)
                        outputDiv.innerHTML = "";

                    let html = "";

                    //alert ('currentAppUser: {appUser}' + appUser   );
                    let postItemCount = 0;
                    let startIdx = 0;
//    let v_timestamp_last = Date.now();
//    let v_totaltime = 0;
//    console.log('v_timestamp ' + v_timestamp_last);
                                            

                    renderPage (startIdx, result);
                    //console.log('startIdx 1 ' + startIdx + ' ' + result.keys.length);
                    //for (const key in result.data) {
                    //alert(`Retrieved ${result.count} records successfully`);
           
//        let v_date_now = Date.now();
//        let v_timelapsed = v_date_now - v_timestamp_last;
//        v_timestamp_last = v_timestamp_last + v_timelapsed;
//        v_totaltime = v_totaltime + v_timelapsed;
//        console.log('v_totaltime 4- ' + v_timestamp_last + ' ' + v_totaltime + ' ' + v_timelapsed );
                async function renderPage (startIdx, result)
                {
                        //const btnPageDownField = document.getElementById("btnPageDown"); //onClick="renderPage(${startIdx}, ${result})"                           
                        //btnPageDownField.remove();
      
      
                    
                for (let i = startIdx; i < result.data.length; i++ )  
                    {  // in result.data) {
                     //console.log('startIdx ' + startIdx + ' ' + i + ' '  + result.count + ' ' + result.data.length); //data.keys.length

                            if (postItemCount >= 10 ) //0..4 - 5
                            {                            
                                postItemCount = 0;
                                 //startIdx = i;
                                //console.log('startIdx = '  + startIdx);
                                html += `<br><br><div  class="col-md-2">
                                   <input type = "button" class="crud-btn" id="btnPageDown_${startIdx}"  value = "Page Down ">
                                </div><br><br><br><br>`;
                                outputDiv.innerHTML = html;
                                const btnPageDownField = document.getElementById(`btnPageDown_${startIdx}`); //onClick="renderPage(${startIdx}, ${result})"                           
                                btnPageDownField.addEventListener('click',  async function ()  
                                            {
                                                //alert('x');
                                                document.querySelector(`#btnPageDown_${startIdx}`).remove();
                                                renderPage(startIdx, result);
                                            }
                                );
                             
                                
                                
                                break;
                            }
                            else {
                                //console.log('postItemCount : ' + postItemCount);
                                postItemCount++;
                            };

                        
                            const key = result.keys[i];
                            const post = result.data[key]; 
                           // console.log('post ' + post.id + ' ' + post.userId); 

                            const userPic = `${post.userIdPic}`;
                            const postData = {
                                    postId: post.id,
                                    name: post.name,
                                    userId: post.userId,
                                    title:  post.title,
                                    vidSrc: post?.files?.fileVideo?.path,
                                    timestamp: post.timestamp,
                                    dateCreated: post.dateCreated,
                                    currentAppUser: `${appUser}`,                                    
                                    texts: post.texts,
                                    idPic: userPic //`http://localhost:3100/${userPic.path}`  //post?.files?.fileImg?.path// 
                                };
                          //  console.log('postData ' + postData.idPic);    
                            const postJSON = encodeURIComponent(JSON.stringify(postData));
                            //const user = JSON.parse(decodeURIComponent(userJSON));
                             userJSON = encodeURIComponent(JSON.stringify(user));
                                
                            
//                            alert(`test`);
//                            alert(`${post.files}` );
                            if (startIdx === 0)
                                html += `<div  style="margin: 10px 0;background-color:  dodgerblue">
                                        <div class="col-md-3 control-label">
                                            Post Date
			                </div>
			                <div class="col-md-1 control-label">
                                            User
			                </div>
                                        
			                <div class="col-md-3 control-label">
                                            Name
			                </div>
			                <div class="col-md-3 control-label">
                                            Post text
			                </div>
			                <div class="col-md-2 control-label" >
                                            Post Image
			                </div><br><hr>
                                        </div>`;

                            html +=
                            `<div  >
			                <div class="col-md-3 align-left">
                                            <input  class="form-control" id="dateCreated" 
                                            name="dateCreated" type="text" 
                                            value=${post.dateCreated} readonly><br>
                        
			                </div>
			               
			                <div class="col-md-1 align-left"  >
                                            <img  src=${postData.idPic} style="width:100%;height:100%;" alt="Avatar">                        
			                </div>

			                <div class="col-md-3" align-left>
                                            <input class="form-control"  id="name" 
                                            name="name" type="text" 
                                            value=${post.name} readonly> <br>
			                </div>
                        

			                <div class="col-md-3">                        
                                            <textarea class="form-control"  id="texts" 
                                                name="texts" rows="" cols="25" 
                                                readonly  >${post.texts}
                                            </textarea>                        
                        
			                </div>

			                <div class="col-md-2">
                                            <img  src=${post?.files?.fileImg?.path} || null  
                                                    style="align-self:  auto ;
                                                    width:50%;height:25%;" alt="Avatar"/> 
                                            <a href=${post?.files?.fileImg?.path} || null
                                                onmouseover="this.style.color='red'",
                                                onmouseleave="this.style.color='blue'",
                                                onmouseup="this.text='Click to enlarge'",
                                                onmousedown="this.text='You cliked me'">
                                                Click me
                                            </a><br>
                                        </div><br><br><br>
                        
                                        
                            </div>

                            <div  >
			                <div class="col-md-4 align-left">
                                                <a href="showPosts.html?userData=${userJSON}&postData=${postJSON}",
                                                    onmouseover="this.style.color='red'",
                                                    onmouseleave="this.style.color='blue'",
                                                    onmouseup="this.text='Change view(Click)'",
                                                    onmousedown="this.text='You cliked me'">
                                                    Click to play Video - ${postData.postId}
                                                </a> 
                        
                        
			                </div>
			               
			                <div class="col-md-3" align-left>
                                            <a href=${post?.files?.file?.path} || null,
                                                    onmouseover="this.style.color='red'",
                                                    onmouseleave="this.style.color='blue'">
                                                    Click: Open attached file
                                                </a>
                        
			                </div>
                        

			                <div class="col-md-3">                        
                                            <a href="postTexts.html?postTexts=${post.texts}&postId=${post.id}&imgSrc=${post?.files?.fileImg?.path}",
                                                    onmouseover="this.style.color='red'",
                                                    onmouseleave="this.style.color='blue'">
                                                    Click: ${post.title}
                                                </a>
                        
			                </div>

			                <div class="col-md-2">
                                            <a href=${post.urlLink} || null
                                                onmouseover="this.style.color='red'",
                                                onmouseleave="this.style.color='blue'",
                                                onmouseup="this.text='Go to: ${post.urlLink}'",
                                                onmousedown="this.text='You cliked me'">
                                                Go to LInk: ${post.urlLink}
                                            </a><br>
                        
                                        </div><br><br><br>
                        
                                        
                            </div><br>`;
                            
                            startIdx++;
                             
                            outputDiv.innerHTML = html;
//                                const btnPageDownField = document.getElementById("btnPageDown"); //onClick="renderPage(${startIdx}, ${result})"                           
//                                btnPageDownField.addEventListener('click',  async function ()  
//                                            {
//                                                alert('x');
//                                                renderPage(startIdx, result);
//                                            }
//                                );
                            
                                //alert('startIdx 2 = '  + startIdx);
                                    
                    }
                    

                    
                                
//                    outputDiv.innerHTML = html;
                    
                }

                        
                    } catch (err) {
                    console.error("Load error:", err);
                    //alert("Error reading file: " + err.message);
                }
                
                
            }

           
            async function searchPosts(e) {
  		try {
                    e.preventDefault();
                    const searchTitle = document.getElementById("searchTitle").value;
                    if (searchTitle.trim() === "") { 
                        alert ("No title texts entered to search... ");
                        //return false;
                        };
                        
                   // alert (`${BACKEND_URL}/search?q=${searchTitle}`);
                    const response = await fetch(`${BACKEND_URL}/search?q=${searchTitle}`,{
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                            });

                    const result = await response.json();
                    // Render updated data in a table
                    const outputDiv = document.getElementById('outputPosts');
                    //alert(`<h3>${result.message}:  ${result.count}</h3>`);
//                    let html = `<h3>${result.message}:  ${result.count}</h3>`;
                    let html = "";

                    //alert ('currentAppUser: {appUser}' + appUser   );
                    let postItemCount = 0;
                    let startIdx = 0;             
                    
                    renderPage (startIdx, result);

//                    outputDiv.innerHTML = html;
                    //alert(`Retrieved ${result.count} records successfully`);
                async function renderPage (startIdx, result)
                {
                        //const btnPageDownField = document.getElementById("btnPageDown"); //onClick="renderPage(${startIdx}, ${result})"                           
                        //btnPageDownField.remove();
      
      
                    
                for (let i = startIdx; i < result.data.length; i++ )  
                    {  // in result.data) {
                     //console.log('startIdx ' + startIdx + ' ' + i + ' '  + result.count + ' ' + result.data.length); //data.keys.length

                            if (postItemCount >= 10 ) //0..4 - 5
                            {                            
                                postItemCount = 0;
                                 //startIdx = i;
                                console.log('startIdx = '  + startIdx);
                                html += `<br><div  class="col-md-2">
                                   <input type = "button" class="crud-btn" id="btnPageDown_${startIdx}"  value = "Page Down ">
                                </div><br><br><br>`;
                                outputDiv.innerHTML = html;
                                const btnPageDownField = document.getElementById(`btnPageDown_${startIdx}`); //onClick="renderPage(${startIdx}, ${result})"                           
                                btnPageDownField.addEventListener('click',  async function ()  
                                            {
                                                //alert('x');
                                                document.querySelector(`#btnPageDown_${startIdx}`).remove();
                                                renderPage(startIdx, result);
                                            }
                                );
                             
                                
                                
                                break;
                            }
                            else {
                                //console.log('postItemCount : ' + postItemCount);
                                postItemCount++;
                            };

                        
                            const key = result.keys[i];
                            const post = result.data[key]; 
                            //console.log('post ' + post.id + ' ' + post.userId); 

                            const userPic = `${post.userIdPic}`;
                            const postData = {
                                    postId: post.id,
                                    name: post.name,
                                    userId: post.userId,
                                    title:  post.title,
                                    vidSrc: post?.files?.fileVideo?.path,
                                    timestamp: post.timestamp,
                                    dateCreated: post.dateCreated,
                                    currentAppUser: `${appUser}`,                                    
                                    texts: post.texts,
                                    idPic: userPic //`http://localhost:3100/${userPic.path}`  //post?.files?.fileImg?.path// 
                                };
                          //  console.log('postData ' + postData.idPic);    
                            const postJSON = encodeURIComponent(JSON.stringify(postData));
                            //const user = JSON.parse(decodeURIComponent(userJSON));
                             userJSON = encodeURIComponent(JSON.stringify(user));
                                
                            
//                            alert(`test`);
//                            alert(`${post.files}` );
                            if (startIdx === 0)
                                html += `<div class="form-group" >
                                        <div class="col-md-3 control-label">
                                            Post Date
			                </div>
			                <div class="col-md-1 control-label">
                                            User
			                </div>
                                        
			                <div class="col-md-2 control-label">
                                            Name
			                </div>
			                <div class="col-md-4 control-label">
                                            Post text
			                </div>
			                <div class="col-md-2 control-label" >
                                            Post Image
			                </div>
                                        </div>`;

//                            html +=
//                            `<div class="form-group" >
//			                <div class="col-md-3 ">
//                                            <input  class="form-control" id="dateCreated" 
//                                            name="dateCreated" type="text" 
//                                            value=${post.dateCreated} readonly><br>
//                                                <a href="showPosts.html?userData=${userJSON}&postData=${postJSON}",
//                                                    onmouseover="this.style.color='red'",
//                                                    onmouseleave="this.style.color='blue'",
//                                                    onmouseup="this.text='Change view(Click)'",
//                                                    onmousedown="this.text='You cliked me'">
//                                                    Click to play Video - ${postData.postId}
//                                                </a> 
//                        
//                        
//			                </div>
//			               
//			                <div class="col-md-1 align-left"  >
//                                            <img  src=${postData.idPic} style="width:100%;height:100%;" alt="Avatar">                        
//			                </div>
//
//			                <div class="col-md-3" align-left>
//                                            <input class="form-control"  id="name" 
//                                            name="name" type="text" 
//                                            value=${post.name} readonly> <br>
//			                </div>
//                        
//
//			                <div class="col-md-3">                        
//                                            <textarea class="form-control"  id="texts" 
//                                                name="texts" rows="" cols="25" 
//                                                readonly  >${post.texts}
//                                            </textarea>                        
//                                            <a href="postTexts.html?postTexts=${post.texts}",
//                                                    onmouseover="this.style.color='red'",
//                                                    onmouseleave="this.style.color='blue'">
//                                                    Click: ${post.title}
//                                                </a>
//                        
//			                </div>
//
//			                <div class="col-md-2">
//                                            <img  src=${post?.files?.fileImg?.path} || null  
//                                                    style="align-self:  auto ;
//                                                    width:50%;height:25%;" alt="Avatar"/> 
//                                            <a href=${post?.files?.fileImg?.path} || null
//                                                onmouseover="this.style.color='red'",
//                                                onmouseleave="this.style.color='blue'",
//                                                onmouseup="this.text='Click to enlarge'",
//                                                onmousedown="this.text='You cliked me'">
//                                                Click me
//                                            </a>
//                                        </div>
//                        
//                                        
//                            </div>`;

                            html +=
                            `<div  >
			                <div class="col-md-3 align-left">
                                            <input  class="form-control" id="dateCreated" 
                                            name="dateCreated" type="text" 
                                            value=${post.dateCreated} readonly><br>
                        
			                </div>
			               
			                <div class="col-md-1 align-left"  >
                                            <img  src=${postData.idPic} style="width:100%;height:100%;" alt="Avatar">                        
			                </div>

			                <div class="col-md-3" align-left>
                                            <input class="form-control"  id="name" 
                                            name="name" type="text" 
                                            value=${post.name} readonly> <br>
			                </div>
                        

			                <div class="col-md-3">                        
                                            <textarea class="form-control"  id="texts" 
                                                name="texts" rows="" cols="25" 
                                                readonly  >${post.texts}
                                            </textarea>                        
                        
			                </div>

			                <div class="col-md-2">
                                            <img  src=${post?.files?.fileImg?.path} || null  
                                                    style="align-self:  auto ;
                                                    width:50%;height:25%;" alt="Avatar"/> 
                                            <a href=${post?.files?.fileImg?.path} || null
                                                onmouseover="this.style.color='red'",
                                                onmouseleave="this.style.color='blue'",
                                                onmouseup="this.text='Click to enlarge'",
                                                onmousedown="this.text='You cliked me'">
                                                Click me
                                            </a><br>
                                        </div><br><br><br>
                        
                                        
                            </div>

                            <div  >
			                <div class="col-md-4 align-left">
                                                <a href="showPosts.html?userData=${userJSON}&postData=${postJSON}",
                                                    onmouseover="this.style.color='red'",
                                                    onmouseleave="this.style.color='blue'",
                                                    onmouseup="this.text='Change view(Click)'",
                                                    onmousedown="this.text='You cliked me'">
                                                    Click to play Video - ${postData.postId}
                                                </a> 
                        
                        
			                </div>
			               
			                <div class="col-md-3" align-left>
                                            <a href=${post?.files?.file?.path} || null,
                                                    onmouseover="this.style.color='red'",
                                                    onmouseleave="this.style.color='blue'">
                                                    Click: Open arrched file
                                                </a>
                        
			                </div>
                        

			                <div class="col-md-3">                        
                                            <a href="postTexts.html?postTexts=${post.texts}&postId=${post.id}&imgSrc=${post?.files?.fileImg?.path}",
                                                    onmouseover="this.style.color='red'",
                                                    onmouseleave="this.style.color='blue'">
                                                    Click: ${post.title}
                                                </a>
                        
			                </div>

			                <div class="col-md-2">
                                            <a href=${post.urlLink} || null
                                                onmouseover="this.style.color='red'",
                                                onmouseleave="this.style.color='blue'",
                                                onmouseup="this.text='Go to link'",
                                                onmousedown="this.text='You cliked me'">
                                                Go to: ${post.urlLink}
                                            </a><br>
                        
                                        </div><br><br><br>
                        
                                        
                            </div><br>`;
                            
                            startIdx++;
                             
                            outputDiv.innerHTML = html;
                            
                             
//                                const btnPageDownField = document.getElementById("btnPageDown"); //onClick="renderPage(${startIdx}, ${result})"                           
//                                btnPageDownField.addEventListener('click',  async function ()  
//                                            {
//                                                alert('x');
//                                                renderPage(startIdx, result);
//                                            }
//                                );
                            
                                //alert('startIdx 2 = '  + startIdx);
                                    
                    }
                    

                    
                                
//                    outputDiv.innerHTML = html;
                    
                }
                    
                    
                    } catch (err) {
                    console.error("Load error:", err);
                    //alert("Error reading file: " + err.message);
                }                
            }
            
            
//            async function getComments() {
//  		try {
//                   
//                    const response = await fetch(`${BACKEND_URL}/getComments`,{
//                        method: 'GET',
//                        headers: { 'Content-Type': 'application/json' }
//                            });
//
//                    const result = await response.json();
//                    // Render updated data in a table
//                    const outputDiv = document.getElementById('outputCommnents');
//                    //alert(`<h3>${result.message}:  ${result.count}</h3>`);
//                    let html = `<h3>${result.message}:  ${result.count}</h3>`;
//                    
//                    for (const key in result.data) {
//                            const comment = result.data[key]; 
//                            //alert(`comment.commentId ${comment.commentId} ${comment.user}`);
////                            alert(`${post.files}` );
//                            html += 
//                            `<div class="form-group">	                        
//			                <div class="col-md-2">
//                                            <input class="form-control"  id="commentId" 
//                                            name="commentId" type="text" 
//                                            value=${comment.commentId} readonly>
//			                </div>
//			                <div class="col-md-2">
//                                            <input class="form-control"  id="user" 
//                                            name="user" type="text" 
//                                            value=${comment.user} readonly>
//			                </div>
//			                <div class="col-md-2">
//                                            <input class="form-control"  id="timestamp" 
//                                            name="timestamp" type="text" 
//                                            value=${comment.timestamp} readonly>
//			                </div>                       
//
//			                <div class="col-md-4">
//                                            <textarea class="form-control"  id="texts" 
//                                                name="texts" rows="" cols="25" 
//                                                readonly  >${comment.texts}
//                                            </textarea>
//                                            <!-- <br>
//                                            <label id="title" name = "title" size="30">${post.title} 
//                                            </label> -->
//			                </div>
//
//                            </div>`;
//
//
//                        
//                    }
//                    outputDiv.innerHTML = html;
//                    //alert(`Retrieved ${result.count} records successfully`);
//                    
//                    } catch (err) {
//                    console.error("Load error:", err);
//                    //alert("Error reading file: " + err.message);
//                }
//                
//            }          
            async function addPost(e) {
	
                e.preventDefault();
                const formData = new FormData();
                //nameField.value = appUser;
                //alert('timestamp');
                //formData.append("timestamp", timestampField.value);
                //console.log ("nameField.value " + appUser);
                formData.append("name", nameField.value);
                formData.append("userId", userField.value);
                
                formData.append("userIdPic", userIdPicField.src);
                
                formData.append("title", titleField.value);
                //console.log ("titleField.value " + titleField.value);
                formData.append("texts", textsField.value);
                formData.append("postType", postTypeField.value);
                formData.append("postClass", postClassField.value);
                formData.append("urlLink", urlLinkField.value);
                
                
                
                //console.log ("textsField.value " + textsField.value);
                
                //formData.append("timestamp", timestampField.value);
                //console.log ("timestampField.value " + timestampField.value);
                
                formData.append("file", fileField.files[0]);
                formData.append("fileImg", fileImgField.files[0]);
                formData.append("fileVideo", fileVideoField.files[0]);
                //alert('before fetch');
                
                try
                {    
                  //  console.log (`${BACKEND_URL}/addPost`);
                    const res = await fetch(`${BACKEND_URL}/addPostAsync`, {
                        method: 'POST',
                        body: formData //if sending text/data + files
                       
                        //body: JSON.stringify(userData) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                    const resultData =  await res.json(); 
                                 //   window.reload;

                    
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
//                    alert('resultData.success ' + resultData.success);
//                    alert('resultData.data.name ' + resultData.data.name + ' ' + resultData.data.userId);
                    if (resultData.success) {
                        window.location.href=`https://postitapp-76uq.onrender.com/index.html?userData=${userJSON}`;
                       // alert('resultData.data.texts= ' + resultData.data.texts);
                        //resultData.data.texts="";
                        titleField.value = "";
                        textsField.value = "";
                        fileField.files[0] = "";
                        fileImgField.files[0] = "";
                        fileVideoField.files[0] = "";

                        document.getElementById("outputPost").textContent = resultData.message; //+   
                        
                                //' data.file.filename ' + data.file.filename +
                                //' data.file.originalfilename ' + data.file.originalname +
                               // ' data.file.path ' + data.file.path ;
                    }			
                    else {
			//idField.value = data.id;
			//alert(data.success || 'no data found.');
                        throw new Error(`Data error: ${resultData.message} `);
			}
		} //try	
                catch (err) {
                    document.getElementById("outputPost").textContent = "Error: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }
            
            async function getUserPic(v_userId) {
  		try {
                  //  alert (`${BACKEND_URL}/getUserPic2/${v_userId.trim()}`);
                    const response = await fetch(`${BACKEND_URL}/getUserPic/${v_userId}`,{
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                            });
//console.log('response ' + `${BACKEND_URL}/getUserPic/${userId.trim()}`);
                    const result = await response.json();
                   // alert ('result.success ' + result.success);
                    if (result.success)
                        {
                            const fileImg = result.user.files?.fileImg || null;
                            return fileImg;    
//                            if (fileImg) {
//                           console.log('fileImg.path ' );
//                           console.log('fileImg.path 1' + fileImg.path);
//                                
//                                return fileImg;}
//                            else {
//                            throw new Error(`Data error: ${result.message} `); 
//                             return null ;}
                        }
                        else return false;
                    } catch (err) {
                    console.error("Load error:", err);
                    //alert("Error reading file: " + err.message);
                }                
            }
                
            
//            async function addComment(e) {
//	
//                //e.preventDefault();
//                const formData = new FormData();
//                alert('timestamp');
//                //formData.append("timestamp", timestampField.value);
//                formData.append("postId", postIdField.value);
//                formData.append("commentId", commentIdField.value);
//                formData.append("commentBy", commentByField.value);
//                formData.append("texts", commentTextsField.value);
//                formData.append("timestamp", commentTimestampField.value);
//                
//                formData.append("respComment", respCommentField.responses[0]);
//                
//                try
//                {    
//                    
//                    const res = await fetch(`${BACKEND_URL}/addComment`, {
//                        method: 'POST',
//                        body: formData //if sending text/data + files
//                       
//                        //body: JSON.stringify(userData) //if sending only text/data no files
//                    });
//                    /*
//                    .then(res.json())
//                    .then(result => console.log(' Saved: '),result)
//                    .catch(err => console.error('Error: '), err);                
//            */
//                alert('resultData ' );
//                    const resultData =  await res.json(); 
//				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
//                    alert('resultData.success ' + resultData.success);
//                    if (resultData.success) {
//                        //resultData.data.texts="";
//			document.getElementById("outputComment").textContent = resultData.message; //+   
//                                //' data.file.filename ' + data.file.filename +
//                                //' data.file.originalfilename ' + data.file.originalname +
//                               // ' data.file.path ' + data.file.path ;
//                    }			
//                    else {
//			//idField.value = data.id;
//			//alert(data.success || 'no data found.');
//                        throw new Error(`Data error: ${resultData.message} `);
//			}
//		} //try	
//                catch (err) {
//                    document.getElementById("outputComment").textContent = "Error: " + err + " " ;
//                    //alert('outerror' + "Error: " + err + " ");
//				}
//            }

//            async function getComments() {
//  		try {
//                   
//                    const response = await fetch(`${BACKEND_URL}/getComments`,{
//                        method: 'GET',
//                        headers: { 'Content-Type': 'application/json' }
//                            });
//
//                    const result = await response.json();
////                    console.log("Server response:", result);
////                    console.log(' result ' + result);
//                    // Render updated data in a table
//                    const outputDiv = document.getElementById('outputComments');
//                    //alert(`<h3>${result.message}:  ${result.count}</h3>`);
//                    let html = `<h3>${result.message}:  ${result.count}</h3>`;
//                    
//                    for (const key in result.data) {
//                            const comment = result.data[key]; 
////                            alert(`test`);
////                            alert(`${post.files}` );
//                            html += 
//                            `<div class="form-group">	                        
//			                <div class="col-md-2">
//                                            <input class="form-control"  id="timestamp" 
//                                            name="timestamp" type="text" 
//                                            value=${comment.timestamp} readonly>
//			                </div>
//			                <div class="col-md-2">
//                                            <input class="form-control"  id="name" 
//                                            name="name" type="text" 
//                                            value=${comment.user} readonly>
//			                </div>
//			                <div class="col-md-8">
//                                            <textarea class="form-control"  id="texts" 
//                                                name="texts" rows="" cols="25" 
//                                                readonly  >${comment.texts}
//                                            </textarea>
//			                </div>
//
////			                <div class="col-md-2">
////                                            <img  src=${post?.files?.fileImg?.path} || null  
////                                                    style="align-self:  auto ;
////                                                    width:80%;height:25%;" alt="Avatar"/> 
////                                            <a href=${post?.files?.fileImg?.path} || null
////                                                onmouseover="this.style.color='red'",
////                                                onmouseleave="this.style.color='blue'",
////                                                onmouseup="this.text='Click to enlarge'",
////                                                onmousedown="this.text='You cliked me'">
////                                                Click to enlarge
////                                            </a>
////                                        </div>
//                                        
//                            </div>`;
//                           
//                    }
//                    outputDiv.innerHTML = html;
//                    //alert(`Retrieved ${result.count} records successfully`);
//                    
//                    } catch (err) {
//                    console.error("Load error:", err);
//                    alert("Error reading file: " + err.message);
//                }
//                
//            }
var xbg;
$(function() {
        $('#btnAll').on('click', 
		function(){
                        var x = document.getElementById("btnAll");
                        //alert (x.style.backgroundColor);
                        //var xbg = x.style.backgroundColor;                        
                        btnTypeEnable();                        
                        x.disabled = true;
                        x.style = "background-color:#455";
                        getPosts('All', filterTypeField.value);
                        
                        
                    });
        });



$(function() {
        $('#btnGen').on('click', 
		function(){
                        var x = document.getElementById("btnGen");
//                        alert (x.style.backgroundColor);
//                        if (x.style.backgroundColor !== xbg) 
//                            var xbg = x.style.backgroundColor;
                        btnTypeEnable();
                        x.disabled = true;
                        x.style = "background-color:#455";
//                        xbg = x.style.backgroundColor;
                        getPosts('Gen', filterTypeField.value);
                    });
        });

$(function() {
        $('#btnAnnounce').on('click', 
		function(){
                    
                        var x = document.getElementById("btnAnnounce");
//                        var xbg = x.style.backgroundColor;
                        
                        btnTypeEnable();                        
                        x.disabled = true;
                        x.style = "background-color:#455";
                        getPosts('Announce', filterTypeField.value);
                    });
        });

$(function() {
        $('#btnGreet').on('click', 
		function(){
                    
                        var x = document.getElementById("btnGreet");
//                        var xbg = x.style.backgroundColor;
                        
                        btnTypeEnable();                        
                        x.disabled = true;
                        x.style = "background-color:#455";
                        getPosts('Greet', filterTypeField.value);
                    });
        });

$(function() {
        $('#btnNote').on('click', 
		function(){
                    
                        var x = document.getElementById("btnNote");
//                        var xbg = x.style.backgroundColor;
                        
                        btnTypeEnable();                        
                        x.disabled = true;
                        x.style = "background-color:#455";
                        getPosts('Note', filterTypeField.value);
                    });
        });

$(function() {
        $('#btnCommend').on('click', 
		function(){
                    
                        var x = document.getElementById("btnCommend");
//                        var xbg = x.style.backgroundColor;
                        
                        btnTypeEnable();                        
                        x.disabled = true;
                        x.style = "background-color:#455";
                        getPosts('Commend', filterTypeField.value);
                    });
        });
           
$(function() {
        $('#btnWarn').on('click', 
		function(){
                    
                        var x = document.getElementById("btnWarn");
//                        var xbg = x.style.backgroundColor;
                        
                        btnTypeEnable();                        
                        x.disabled = true;
                        x.style = "background-color:#455";
                        getPosts('Warn', filterTypeField.value);
                    });
        });

$(function() {
        $('#btnWarn').on('click', 
		function(){
                    
                        var x = document.getElementById("btnWarn");
//                        var xbg = x.style.backgroundColor;
                        
                        btnTypeEnable();                        
                        x.disabled = true;
                        x.style = "background-color:#455";
                        getPosts('Warn', filterTypeField.value);
                    });
        });

$(function() {
        $('#btnRemind').on('click', 
		function(){
                    
                        var x = document.getElementById("btnRemind");
//                        var xbg = x.style.backgroundColor;
                        
                        btnTypeEnable();                        
                        x.disabled = true;
                        x.style = "background-color:#455";
                        getPosts('Remind', filterTypeField.value);
                    });
        });

$(function() {
        $('#btnReommend').on('click', 
		function(){
                    
                        var x = document.getElementById("btnReommend");
//                        var xbg = x.style.backgroundColor;
                        
                        btnTypeEnable();                        
                        x.disabled = true;
                        x.style = "background-color:#455";
                        getPosts('Reommend', filterTypeField.value);
                    });
        });
        
$(function() {
        $('#btnEntertain').on('click', 
		function(){
                    
                        var x = document.getElementById("btnEntertain");
//                        var xbg = x.style.backgroundColor;
                        
                        btnTypeEnable();                        
                        x.disabled = true;
                        x.style = "background-color:#455";
                        getPosts('Entertain', filterTypeField.value);
                    });
        });

$(function() {
        $('#btnNews').on('click', 
		function(){
                    
                        var x = document.getElementById("btnNews");
//                        var xbg = x.style.backgroundColor;
                        
                        btnTypeEnable();                        
                        x.disabled = true;
                        x.style = "background-color:#455";
                        getPosts('News', filterTypeField.value);
                    });
        });

           function btnTypeEnable() {
                const btns = document.querySelectorAll('.btnType');
                    btns.forEach(btn => {
                           if (btn === document.getElementById("btnAll"))
                               btn.style = "background-color:#400;"; //restore background
                           else if (btn === document.getElementById("btnGen"))
                               btn.style = "background-color:blueviolet;" //restore background
                           else if (btn === document.getElementById("btnAnnounce"))
                               btn.style = "background-color:red;"; //restore background
                           else if (btn === document.getElementById("btnGreet"))
                               btn.style = "background-color:orange"; //restore background
                           else if (btn === document.getElementById("btnNote"))
                               btn.style = "background-color:#cccc00"; //restore background
                           else if (btn === document.getElementById("btnCommend"))
                               btn.style = "background-color:violet;"; //restore background
                           else if (btn === document.getElementById("btnWarn"))
                               btn.style = "background-color:green;"; //restore background
                           else if (btn === document.getElementById("btnRemind"))
                               btn.style = "background-color:indigo"; //restore background btnReommend
                           else if (btn === document.getElementById("btnReommend"))
                               btn.style = "background-color:cyan;"; //restore background btnReommend
                           else if (btn === document.getElementById("btnEntertain"))
                               btn.style = "background-color:cadetblue;"; //restore background btnNews
                           else if (btn === document.getElementById("btnNews"))
                               btn.style = "background-color:blue;"; //restore background 
                           
                           btn.disabled = false; //enable
                        }
                        );
            
            }
           function getSelectedType() {
                const btns = document.querySelectorAll('.btnType');
                    var v_type = 'None';
                    btns.forEach(btn => {
                           console.log('btn.disabled ' + btn.disabled + ' ' + btn.value);
                           if (btn.disabled === true)
                           {
                               if (btn === document.getElementById("btnAll"))
                                   v_type = "All"; //restore background
                               else if (btn === document.getElementById("btnGen"))
                                   v_type = "Gen"; //restore background
                               else if (btn === document.getElementById("btnAnnounce"))
                                   v_type = "Announce"; //restore background
                               else if (btn === document.getElementById("btnGreet"))
                                   v_type = "Greet";
                               else if (btn === document.getElementById("btnNote"))
                                   v_type = "Note"; 
                               else if (btn === document.getElementById("btnCommend"))
                                   v_type = "Commend"; 
                               else if (btn === document.getElementById("btnWarn"))
                                   v_type = "Warn"; 
                               else if (btn === document.getElementById("btnRemind"))
                                   v_type = "Remind"; 
                               else if (btn === document.getElementById("btnReommend"))
                                   v_type = "Reommend"; 
                               else if (btn === document.getElementById("btnEntertain"))
                                   v_type = "Entertain"; 
                               else if (btn === document.getElementById("btnNews"))
                                   v_type = "News"; 
                               else 
                                   v_type = "None"; 
                           }
                       }); 
                       return v_type; 
                   }