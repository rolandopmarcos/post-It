    	   //replace eoth your render backend url 
           //const BACKEND_URL = "http://localhost:3000/";
            //const BACKEND_URL = "";
          const BACKEND_URL = "https://post-it-hdoy.onrender.com";
			//const user = document.getElementById("user").value;
            //user detail
            
            const urlParams = new URLSearchParams(window.location.search);
            
            const postJSON = urlParams.get('postData');
            const postObj = JSON.parse(decodeURIComponent(postJSON));

            const userJSON = urlParams.get('userData');
            const user = JSON.parse(decodeURIComponent(userJSON));
           
            let appUser = user.user;
            
//            const urlParams = new URLSearchParams(window.location.search);
//            let appUser = urlParams.get('user') || "rolando";

            const idField = document.getElementById("id");				
            //const timestampField = document.getElementById("timestamp");
            const nameField = document.getElementById("name");            
            const titleField = document.getElementById("title");
            const timestampField = document.getElementById("timestamp");
           
            const textsField = document.getElementById("texts");
            
            
            const outputPostHistoryField = document.getElementById("outputPostHistory");
             const outputPostsAndReponsesField = document.getElementById("outputPostsAndReponses");
            
            const outputCommentsField = document.getElementById("outputComments");
            const outputCommentField = document.getElementById("outputComment");
            const btnaddPostField = document.getElementById("btnAddComment");
            const clickAreaItemField = document.getElementById("clickArea2");
            


            const fileField = document.getElementById("file");
            const fileNameField = document.getElementById("fileName");
            const fileImgField = document.getElementById("fileImg");
            const fileImgNameField = document.getElementById("fileImgName");
            const fileVideoField = document.getElementById("fileVideo");
            const fileVideoNameField = document.getElementById("fileVideoName");
            
//            let lastLength = history.length;
            
            
//            window.addEventListener('popstate',   (e) => { 
//                //e.preventDefault();
//                alert('popstate');
//                const currentLength = history.length;
//                if (currentLength < lastLength) {
//                    
//                    window.open(index.html);
//                };
//                lastLength = currentLength;
//                
//            });
            
//
//            const idpicField = document.getElementById("idpic");
//            const idVideoField = document.getElementById("idVideo");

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


            //window.onload =  loadPageComment();  //getComments();

           let postTimerId = null;
           function startTimer() {
               if (postTimerId !== null) return;
               
                    postTimerId = setInterval(() => {
                    //alert('I update posts every 5 mins!');
                    loadPageComment();  //getComments();
                    }, 300000); //5mins
           }
            //function showPosts = () => {
            function  stopTimer() {
                //  console.log('postsTimer ' + postTimerId);
                  
                if (postTimerId === null ) return;
                clearInterval(postTimerId);
                postTimerId = null;
                console.log('Timer stopped.');
                    
                }
            
            
            function showPosts() {    
                
                
                setTimeout(() => {
                    loadPageComment();  //getComments();
                    //console.log('I only show once after 5 seconds!');
                }, 0);                
                // Calling setInterval() and passing a function that shows an alert every 5 se  //conds.
//                postsTimer = setInterval(() => {
//                    //alert('I update posts every 5 mins!');
//                    loadPageComment();  //getComments();
//                    }, 25000);
                

                startTimer();
//                stopTimer();
//                startTimer();
                
            };
            
            
            window.onload = showPosts;
            
            
            //window.onload =  loadPagePostsAndResponses(); //getComments();
            
//            document.querySelector(".clickWrapper").addEventListener('dblclick',  async (e) => { //.forEach(function(item) {
//                alert('data-postId 0');
//                try{ 
//                    alert('data-postId 1');
//                    e.preventDefault();
//                    alert('data-postId 2');
//                    //e.stopPropagation();
//                    //alert('data-postId) ' + this.getAttribute('data-postId'));
//                    //getData
//                    //data-postId = ${postData.postId} 
////                    const postId = this.getAttribute('data-postId');
////                    const name = this.getAttribute('data-name');
////                    const title = this.getAttribute('data-title');
////                    const vidSrc = this.getAttribute('data-vidSrc');
////                    const timestamp = this.getAttribute('data-timestamp');
////                    const user = this.getAttribute('data-user');
////                    
////
////                    window.location.href = 'showPosts.html?postId=' + encodedURIComponent(postId) +
////                                                      '&name=' + encodedURIComponent(name) + 
////                                                      '&title=' +  encodedURIComponent(title) +
////                                                      '&vidSrc=' +  encodedURIComponent(vidSrc) +
////                                                      '&timestamp=' +  encodedURIComponent(timestamp) +
////                                                      '&user=' +  encodedURIComponent(user);
//                }
//                catch (err)
//                {
//                    console.error("Error:", err);
//                }
//                });
           // });
            
//            document.getElementById("CommentForm").addEventListener('submit', async (e) => {
//                e.preventDefault();
//                const formData = new FormData(e.targert);
//                try{
//                    const res = await fetch ('${BACKEND_URL}/addComment', {
//                        method: 'POST',
//                        body: formData //
//                    });
//                    const result = await res.json();
//                    console.log("Saved: ", result);
//                    
//                }
//                catch (err)
//                {
//                    console.error("Error:", err);
//                }
//            });
            
            function loadSelectedPost(e) {
               // alert('u ' + u);
                //e.preventDefault();
                const btn = e.currentTarget;
//                appUser = "a";
                    //getData
                    //data-postId = ${postData.postId} 
//                    const pid = btn.dataset.pid;
//                    const name = btn.dataset.name;
//                    const title = btn.dataset.title;
//                    const videoSrc = btn.dataset.videoSrc;
//                    const timestamp = btn.dataset.timestamp;
//                    const user = btn.dataset.user;
//                    
                    const pid = btn.getAttribute("data-pid");
                    const name = btn.getAttribute("data-name");
                    const title = btn.getAttribute("data-title");
                    const vidSrc = btn.getAttribute("data-vidSrc");
                    const timestamp = btn.getAttribute("data-timestamp");
                    const dateCreated = btn.getAttribute("data-dateCreated");
                    const user = btn.getAttribute("data-user");
                    //const user = `${appUser}`; //btn.getAttribute("data-user");
                    //alert ('btn.getAttribute("data-user" ' + btn.getAttribute("data-user") + ' user ' + user );
                    

//                    const pid = postData.postId;
//                    const name = postData.name;
//                    const title = postData.title;
//                    const videoSrc = postData.videoSrc;
//                    const timestamp = postData.timestamp;
//                    const user = postData.userName;


//alert("user " + user + " " + ' this user ' + this.getAttribute("data-user"));
//alert("pid " + pid + ' ' + btn.getAttribute("data-pid"));
//alert("name " + name + ' ' + btn.getAttribute("data-name"));


                var newUrl = new URL(window.location);
                const postData = {
                    postId: pid,
                    name: name,
                    title: title,
                    vidSrc: vidSrc,
                    timestamp: timestamp,
                    dateCreated: dateCreated,
                    user: user
                };
                const postJSON = encodeURIComponent(JSON.stringify(postData));
             //   alert(' postJSON ' + postJSON);
                newUrl.searchParams.set("postData", postJSON);

//                newUrl.searchParams.set("postId", pid);
//                newUrl.searchParams.set("postBy", name);
//                newUrl.searchParams.set("title", title);
//                newUrl.searchParams.set("vidSrc", videoSrc);
//                newUrl.searchParams.set("timestamp", timestamp);
//                newUrl.searchParams.set("user", user);
                
//console.log ('newUrl '+ newUrl);
                //window.location.href = newUrl.toString();
                
                //window.location.href = finalUrl.toString();
                window.open(newUrl.toString(),'_self');
                
                //href="jquery.html" target="_blank"
                    //window.onload =  loadPage();
                           //href="showPosts.html?postId=${post?.id}postBy=${post?.name}title=${post?.title}timestamp=${post?.timestamp}"
                    //window.open(`showPosts.html?postId=${pid}&postBy=${name}&title=${title}&timestamp=${timestamp}&user=${user}&videoSrc=${videoSrc}`,'_self'); //videoSrc=${videoSrc}&

                    //window.open('showPosts.html?postId=${encodeURIComponent(pid)}&name=${encodeURIComponent(name)}&title=${encodeURIComponent(title)}&vidSrc=${encodeURIComponent(vidSrc)}&timestamp=${encodeURIComponent(timestamp)}&user=${encodeURIComponent(user)}','_self'); 
                    //window.open('showPosts.html?postId=pid}&name=${encodedURIComponent(name)}&title=${encodedURIComponent(title)}&vidSrc=${encodedURIComponent(vidSrc)}&timestamp=${encodedURIComponent(timestamp)}&user=${encodedURIComponent(user)}','_self'); 
                
            }
 

//            document.querySelector("clickArea").addEventListener('dblclick', function(e) {
//            
//                try{ 
//                    e.preventDefault();
//                    //e.stopPropagation();
//                    alert('data-postId) ' + this.getAttribute('data-postId'));
//                    //getData
//                    const postId = this.getAttribute('data-postId');
//                    const name = this.getAttribute('data-name');
//                    const title = this.getAttribute('data-title');
//                    const vidSrc = this.getAttribute('data-vidSrc');
//                    const timestamp = this.getAttribute('data-timestamp');
//
//               
//                
//                   
//                    window.location.href = 'showPosts.html?postId=' + encodedURIComponent(postId) +
//                                                      '&name=' + encodedURIComponent(name) + 
//                                                      '&title=' +  encodedURIComponent(title) +
//                                                      '&vidSrc=' +  encodedURIComponent(vidSrc) +
//                                                      '&timestamp=' +  encodedURIComponent(timestamp);
//                }
//                catch (err)
//                {
//                    console.error("Error:", err);
//                }
//                });
//           // });

           
                //const video = document.querySelector('idVideo');
            //let viewRecorded = false;
//            video.addEventListener('timeupdate', async (e) => {
//                if (!viewRecorded && video.currentTime >= 3) {
//                    recordView();
//                    viewRecorded = true;
//                    alert ('recView ');
//                }
//            });
            //document.getElementById("idVideo").addEventListener('DOMContentLoaded', async (e) => {
            //let userName = "";
            async function getPostsAndResponses() {
  		try {

//                    const urlParams = new URLSearchParams(window.location.search);
//alert ('user.postId ' +  urlParams);
//            const userJSON = urlParams.get('userData');
//            const user = JSON.parse(decodeURIComponent(userJSON));
//
//alert (user.postId);
                    //const id = urlParams.get('postId');
                    const id = postObj.postId;
                    
                    //alert('getPostsAndResponses - user ' + urlParams.get('user'));
                    //let userName = urlParams.get('userData').user; //`${appUser}`; //urlParams.get('user');
                    //let userName = this.getAttribute("data-user");
                    //alert('let userName ' + userName);
                    
                    
                    const response = await fetch(`${BACKEND_URL}/getPosts/${id}`,{
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                            });

                    const result = await response.json();

//                    const postData = {
//                        postId : id,
//                        name: urlParams.get('postBy'),
//                        title: urlParams.get('title'),
//                        texts: urlParams.get('texts'),
//                        timestamp: urlParams.get('timestamp'),
//                        vidSrc: urlParams.get('vidSrc'),
//                        user: urlParams.get('vidSrc'),
//                        //fileImg: files[0].fileImg.path,                        
//                        views: result.views,
//                        likes: result.likes,
//                        dislikes: result.dislikes
//                    };
//                    
//                    const postData = {
//                        postId : id,
//                        name: urlParams.get('postData').postBy,
//                        title: urlParams.get('postData').title,
//                        texts: urlParams.get('postData').texts,
//                        timestamp: urlParams.get('postData').timestamp,
//                        vidSrc: urlParams.get('postData').vidSrc,
//                        user: urlParams.get('postData').user,
//                        //fileImg: files[0].fileImg.path,                        
//                        views: result.views,
//                        likes: result.likes,
//                        dislikes: result.dislikes
//                    };

                    
                    //Render PostHistory
                    //alert('postData ' );
//                    getPostHistory(postData);
                    //alert('postData ' + postData.postId + ' ' + postData.views);
                    // Render updated data in a table
                    const outputDiv = outputPostsAndReponsesField; //document.getElementById('outputPostsAndResponses');
                    //alert(`<h3>${result.message}:  ${result.count}</h3>`);
                    //let html = `<h3>${result.message}:  ${result.count}</h3>`;
                    
                   
                    let html = ""; 
                    //let pvidArr = [];
                    let postDataArr = [];
                    let pvidCount = 0;
                    let postItemCount = 0;
                    let startIdx = 0;                    
                    //alert('getPostsAndResponses - userName ' + userName);
                    
                    renderPage (startIdx, result);

                   async function renderPage (startIdx, result)
                    {
                      for (let i = startIdx; i < result.data.length; i++ )  
                      {  
//                    for (const key in result.data) {
//                            if (postItemCount >= 10)
//                                break;
//                            else {
//                                //console.log('postItemCount : ' + postItemCount);
//                                postItemCount++;
//                            };
                            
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

                            var key = result.keys[i];

                            var post = result.data[key]; 
                            
                            
                            
                            var pid =  post.id;
                            
                            if (pid === id) { 
                                //console.log(`for id  ${pid} ${id}`); 
                                continue; 
                            } //check it, it seems doing reverse. i've checked it from the example of cici dola chat ai
                            
                            var name =  post.name || null;
                            var userName =  appUser;
                            var title =  post.title;
                            var texts =  post.texts;
                            var timestamp =  post.timestamp || null;
                            var dateCreated =  post.dateCreated || null;
                            var vidSrc =  (post?.files?.fileVideo?.path) || null;
                            var imgSrc =  (post?.files?.fileImg?.path) || null;
                            //var user =  userName;
                            //var postData = {};
                            //alert ('userName 0 ' + userName);
                            
//                            console.log('id ' + post.id + ' ' + post.name + ' ' + 
//                                    post?.title.trim() + ' ' + post?.texts.trim() + ' ' + 
//                                    post.timestamp + ' ' +  
//                                    (post?.files?.fileVideo?.path.trim() || null) + ' ' + 
//                                    post.user);
                            
                            //get post responses
                    
                            const response2 = await fetch(`${BACKEND_URL}/getPostResponses/${pid}`,{
                                    method: 'GET',
                                    headers: { 'Content-Type': 'application/json' }
                            });

                            const result2 = await response2.json();
                            if (!result2)  console.log( ' result2 not ready. ');
                            //alert(`${result2.postResponseData.postBy}  ${result2.postResponseData?.timestamp} `);
                            const postData = {
                                postId : pid,
                                name: name, //result2.postResponseData?.postBy || null,
                                title: title,
                                texts: texts,
                                timestamp: timestamp, //result2.postResponseData?.timestamp || null, //timestamp,
                                dateCreated: dateCreated,
                                vidSrc: post?.files?.fileVideo?.path || null,
                                imgSrc: imgSrc,
                                userName: userName,
                                //fileImg: files[0].fileImg.path,                        
                                comments: result2.comments || 0,
                                views: result2.views || 0,
                                likes: result2.likes || 0,
                                dislikes: result2.dislikes || 0
                            };
//                            alert (`1 ${postData.postId}  ${postData.name}  ${postData.title} ${postData.videoSrc}  ${postData.timestamp} user1: ${postData.user} user3: ${userName}`); 
                            let pvid=`pid${postData.postId}`;
                            //console.log(`pvid  ${pvid}`);
                            //let views = document`${postData.views}`;
                            //alert ('userName ' + postData.userName);
                            

                   
                            html += 
                            `<div class="form-group">	
                                <div class="row"  >
                        
                                    <div class="col-md-4" >
<!--                                    <img  src=${postData.imgSrc} id='pid${pvid}' width= "240" height= "141"
                                             alt="Avatar"> -->
                        
                                        <video class="postVideo" id=${pvid} width= "140" height= "100"                                                 
                                        controls poster=${postData.vidSrc} || null preload="metadata">
                                        <source src=${postData.vidSrc} id="vidSrc" type="video/mp4">
                                            Your browser does not support video                        
                                        </video> 
<!--                                    <input class="form-control"  id="texts" name="texts" type="text" size= "20" value="${postData.texts}" readonly>
                                        </input> -->    
                                        <textarea rows="1" cols=26" id="texts" name="texts" readonly>${postData.texts} 
                                        </textarea>                        
                        
                                    </div>
                                
<!--Post Sum tab -->
                                    <div class="col-md-8" > 
                                        <div class="row">
                                            <div class="col-md-12" >
                                                <input class="form-control"  id="btnClick" name="btnClick" type="button" onClick="loadSelectedPost(event)" size= "75" value="Click me!" 
                                                                data-pid = ${postData.postId} 
                                                                data-name = '${postData.name}'
                                                                data-title = '${postData.title}'
                                                                data-vidSrc = '${postData.vidSrc}' 
                                                                data-timestamp = '${postData.timestamp}'
                                                                data-dateCreated = '${postData.dateCreated}'
                                                                data-user = '${postData.userName}' 
                                                    onmouseover="this.style.color='red'",
                                                    onmouseleave="this.style.color='blue'",
                                                    onmouseup="this.value='Click me!'",
                                                    onmousedown="this.value='You cliked me'"
                                                />
                                            </div>
                                            <div class="col-md-8" >
                                                <input  id="title" name="title" type="label" size= "40" value="Title: ${postData.title}" readonly>
                                                </input>
                        
                                            </div>
                                            <div class="col-md-4" >
                                                <input  id="postId" name="postId" type="label" size= "15" value="Post Id: ${postData.postId}" readonly>
                                                </input>                                                                        
                                            </div>
                                        </div>
                                        <div class="PostSumm" id=pre${pvid}>    
                                            <div class="row">                                
                                                <div class="col-sm-6" >
                                                    <input  type = "label"  id="lblName"  size="40" value = "Name: ${postData.name}">                                
                                                </div>
                                                <div class="col-sm-2">
                                                    <input   type = "label"  id="lblView" size="10" value = "Views">
                                                </div>
                                                <div class="col-sm-2">
                                                    <input   type = "label"  id="lblLike" size="10" value = "Liked">
                                                </div>
                                                <div class="col-sm-1">
                                                    <input   type = "label"  id="lblDisLike" size="5" value = "Disliked">
                                                </div>
                                            </div>   
                                                 
                                            <div class="row">
                                                <div class="col-sm-6" >
                                                    <input   type = "label"  id="lblNameVal"  size="40" value = "Post Date: ${postData.dateCreated}">                                
                                                </div>
                                
                                                <div class="col-sm-2">
                                                    <input   type = "label"  id="lblViewVal" size="10" value = ${postData.views}>
                                                </div>
                                                <div class="col-sm-2">
                                                    <input   type = "label"  id="lblLikeVal" size="10" value = ${postData.likes}>
                                                </div>
                                                <div class="col-sm-1">
                                                    <input   type = "label"  id="lblDisLikeVal" size="5" value = ${postData.dislikes}>
                                                </div>
                                            </div>
                                        </div>
    
                                    </div>
                                </div>

                            
                        
<!--                        <pre  id=pre${pvid}>Name: ${postData.name.trim()}     Post Id: ${postData.postId}     Date: ${postData.dateCreated}
Views:      Liked:      Disliked:    Comments:
    ${postData.views}         ${postData.likes}           ${postData.dislikes}           ${postData.comments}</pre>
-->    
                                
                        

                            </div>`;
                                                   
                            startIdx++;
                                                   
                            
                            //console.log('html ' + pvid + html );
                            outputDiv.innerHTML = html;
                            //console.log('html ' + pvid + html );
                            
                            
                            //await playVideo(pvid);
                            //alert(` playVideo(${pvid})`);
                            //pvidArr[pvidCount++] = pvid;
                            postDataArr[pvidCount++] = postData;
                            //alert(`postData ${postData.postId} ${postData.name}`)
                            //alert(`postDataArr[pvidCount]
                            //alert(`pvidArr ${pvidArr.toString()} ${pvidArr[pvid]}`);

                            //});

                    }
                        
                        //const pv = await playVideo(postVideo);
                        postDataArr.forEach( (postData) => {
                            playVideo2( postData);
                  //          alert(`playVideo(${pvid})`);
                            //console.log(`playVideo2(${postData}`);
                        } );
                        

                   }
                    
                    

                    //alert ('outputDiv.innerHTML ' + outputDiv);
                    //outputDiv.innerHTML = html;
                    //alert(`Retrieved ${result.count} records successfully`);
//alert(`1pvidArr${pvidArr.toString()}`);
                    //document.addEventListener('DOMContentLoaded',  async (e) => { 
                    //    e.preventDefault();
                    //    alert(`pvidArr${pvidArr.toString()}`);
                    //    const btn = e.currentTarget;
                        //const id = urlParams.get('postId');
//                        const postVideo = {
//                              elementId : 'idVideoPlay'
//                              postId:
//                              user:
//                              name:
//                              timestamp:
//                              title:
//                        };
                        
                        
//                        //const pv = await playVideo(postVideo);
//                        postDataArr.forEach( (postData) => {
//                            playVideo2( postData);
//                  //          alert(`playVideo(${pvid})`);
//                            //console.log(`playVideo2(${postData}`);
//                        } );
                        
                   // });
                    
                    } catch (err) {
                    console.error("Load error:", err + " " + "in getPostsAndResponses");
                    //alert("Error reading file: " + err.message);
                }                
            }

           
            async function getPostHist(postData) {
  		try {
//alert(`getPostHist `);
//alert(`${postData.postId}` );
                    // Render updated data in a table
                    outputDiv = document.getElementById('outputPostHistory');
                    //alert(`<h3>${result.message}:  ${result.count}</h3>`);
                    //let html = `<h3>${result.message}:  ${result.count}</h3>`;
                    
                    //alert (` ${postData.name} ${postData.timestamp} ${postData.views} ${postData.likes} ${postData.dislikes}`);

                    html =                     
//                        `<div class="row"> 
//                            <div class="col-md-12">
//                            <input class="form-control"  id="title" name="title" type="text" size= "20" value="${postData.title}" readonly>
//                            </input>
//                                <pre>Name: ${postData.postBy}                      Views:      Liked:       Disliked: 
//Post Date: ${postData.timestamp}          ${postData.views}          ${postData.likes}              ${postData.dislikes}   </pre>                            
//                            </div>
//                        </div>`;


                        `<div class="row" background="light-grey"> 
                            <div class="row" >        
                                <div class="col-sm-offset-1 col-sm-5">
                                    <input   id="title" name="title" type="label" size= "32" value="Title: ${postData.title}" readonly>
                                    </input>
                    
                                </div>
                                <div class="col-sm-6">
                                    <input   id="postId" name="postId" type="label" size= "25" value="Post Id: ${postData.postId}" readonly>
                                    </input>
                                </div>
<!--                                <pre>Name: ${postData.postBy}                      Views:      Liked:       Disliked: -->
<!--Post Date: ${postData.timestamp}            ${postData.views}          ${postData.likes}               ${postData.dislikes}    </pre>  --> 
                    
                            </div>
                            <div class="PostSumm">
                                <div class="row">
                                
                                    <div class="col-sm-offset-1 col-sm-5" >
                                        <input  type = "label"  id="lblName"  size="32" value = "Name: ${postData.postBy}">                                
                                    </div>
                                    <div class="col-sm-1">
                                        <input  type = "label"  id="lblView" size="10" value = "Views">
                                    </div>
                                    <div class="col-sm-1">
                                        <input  type = "label"  id="lblLike" size="10" value = "Liked">
                                    </div>
                                    <div class="col-sm-2">
                                        <input  type = "label"  id="lblDisLike" size="10" value = "Disliked">
                                    </div>
                                </div>   
                                                 
                                <div class="row">
                                    <div class="col-sm-offset-1 col-sm-5" >
                                        <input  type = "label"  id="lblNameVal"  size="32" value = "Post Date: ${postData.dateCreated}">                                
                                    </div>
                                
                                    <div class="col-sm-1">
                                        <input  type = "label"  id="lblViewVal" size="10" value = ${postData.views}>
                                    </div>
                                    <div class="col-sm-1">
                                        <input  type = "label"  id="lblLikeVal" size="10" value = ${postData.likes}>
                                    </div>
                                    <div class="col-sm-2">
                                        <input  type = "label"  id="lblDisLikeVal" size="10" value = ${postData.dislikes}>
                                    </div>
                                </div>
                            </div>
                           
                        </div>`;

                    
                        
                    
                    outputDiv.innerHTML = html;
                 //   alert(' html ' + postData.views);
                    //alert(`Retrieved ${result.count} records successfully`);
                    
                    } catch (err) {
                    console.error("Load error:", err);
                //    alert("Error reading file: " + err.message);
                };                
            };    
                    
            async function getPostHistory(postData) {
  		try {
//alert('getPostHistory ');
                    document.getElementById('idVideoPlay').src = postData.vidSrc;
                    // Render updated data in a table
                    let outputDiv = document.getElementById('outputPostVideo');
                    //alert(`postData.vidSrc ${postData.videoSrc}` );
                    let html = "";                
//                        `<center>
//                            <div class="click-wrapper"
//                                    data-postId=102
//                                    data-author="rolando">
//                                <video class="post-video" id="idVideoPlay" style="max-width: 640px;" width= "600" height= "360"                                                 
//                                    controls src="${postData.videoSrc}" >
//                                                            Your browser does not support video                        
//                                </video> 
//                            </div>
//
//                        </center>`;
                    //alert('html ' + html);     
                    outputDiv.innerHTML = html;
                    // Render updated data in a table
                    outputDiv = document.getElementById('outputPostHistory');
                    //alert(`<h3>${result.message}:  ${result.count}</h3>`);
                    //let html = `<h3>${result.message}:  ${result.count}</h3>`;

                    html =                     
                        `<div class="row" background="light-grey"> 
                            <div class="row" >        
                                <div class="col-sm-offset-1 col-sm-5">
                                    <input   id="title" name="title" type="label" size= "32" value="Title: ${postData.title}" readonly>
                                    </input>
                    
                                </div>
                                <div class="col-sm-6">
                                    <input   id="postId" name="postId" type="label" size= "25" value="Post Id: ${postData.postId}" readonly>
                                    </input>
                                </div>
                    
                            </div>
<!--                                <pre>Name: ${postData.name}                      Views:      Liked:       Disliked: -->
<!--Post Date: ${postData.timestamp}            ${postData.views}          ${postData.likes}               ${postData.dislikes}    </pre>  --> 
                            
                            <div class="postSumm" >
                                <div class="row" >                                
                                    <div class="col-sm-offset-1 col-sm-5" >
                                        <input  type = "label"  id="lblName"  size="32" value = "Name: ${postData.postBy}">                                
                                    </div>
                                    <div class="col-sm-1">
                                        <input  type = "label"  id="lblView" size="10" value = "Views">
                                    </div>
                                    <div class="col-sm-1">
                                        <input  type = "label"  id="lblLike" size="10" value = "Liked">
                                    </div>
                                    <div class="col-sm-2">
                                        <input  type = "label"  id="lblDisLike" size="10" value = "Disliked">
                                    </div>
                                </div>   
                                                 
                                <div class="row">
                                    <div class="col-sm-offset-1 col-sm-5" >
                                        <input  type = "label"  id="lblNameVal"  size="32" value = "Post Date: ${postData.dateCreated}">                                
                                    </div>
                                
                                    <div class="col-sm-1">
                                        <input  type = "label"  id="lblViewVal" size="10" value = ${postData.views}>
                                    </div>
                                    <div class="col-sm-1">
                                        <input  type = "label"  id="lblLikeVal" size="10" value = ${postData.likes}>
                                    </div>
                                    <div class="col-sm-2">
                                        <input  type = "label"  id="lblDisLikeVal" size="10" value = ${postData.dislikes}>
                                    </div>
                                </div>
                            </div>
                        </div>`;
                    
                    outputDiv.innerHTML = html;
                    //alert(`Retrieved ${result.count} records successfully`);
                   // console.log('html showpost ' + html);
                    
                    } catch (err) {
                    console.error("Load error:", err);
               //    alert("Error reading file: " + err.message);
                }                
            }

            async function getComments() {
  		try {
                    //e.preventDefault();
                    //const urlParams = new URLSearchParams(window.location.search);

//                    const id = urlParams.get('postId');
                    const id = postObj.postId;
                    //alert ('id = postObj.postId ' + postObj.postId + ' user ' + appUser);
                    

                    
//                    alert('postId ' + id);
                    const response = await fetch(`${BACKEND_URL}/getComments/${id}`,{
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' }
                            });

                    const result = await response.json();

                    const postData = {
                        postId : id,
                        postBy: postObj.name, //urlParams.get('postBy'), //name
                        title: postObj.title, //urlParams.get('title'),
                        texts: postObj.texts, //  urlParams.get('texts'),
                        timestamp: postObj.timestamp, //urlParams.get('timestamp'),
                        dateCreated: postObj.dateCreated,   
                        vidSrc: postObj.vidSrc, //urlParams.get('vidSrc'),
                        user: urlParams.get('userData').user, //appUser, //urlParams.get('user'),
                        idPic: postObj.imgSrc,
                        //fileImg: files[0].fileImg.path,                        
                        views: result.views,
                        likes: result.likes,
                        dislikes: result.dislikes
                    };
   
                    //Render PostHistory
                    //alert('postData ' );
                    //console.log('getPostHistory(postData) ' + postData.name + ' ' + postData.timestamp +  ' ' + postObj.name + ' ' + postObj.timestamp + ' ' + postObj.postId);
                    getPostHistory(postData);
                    //alert('postData ' + postData.postId + ' ' + postData.views);
                    // Render updated data in a table
                    const outputDiv = document.getElementById('outputComments');
                    const output2Div = document.getElementById('outputSum');
                    
                    //alert(`<h3>${result.message}:  ${result.count}</h3>`);
                    let html = `<h6>${result.message}:  ${result.count}</h6>`;
                    
                    
                    for (const comment of result.comments || []) {
//                        const userPic = await getUserPic(comment?.user);
                        const idPicPath = ` https://userapp-abbe.onrender.com/${comment?.idPic}`;
                        //console.log('idPicPath ' + idPicPath + ' ' + comment?.user);
                            html += 
                            `<div class="form-group">	                        
			                <div class="col-md-2" align-left>
                                            <img  src=${idPicPath} style="width:80%;height:25%;" alt="Avatar">
			                </div>
			                <div class="col-md-2">
                                            <input class="form-control"  
                                            name="user" type="text" 
                                            value=${comment?.user} readonly>
			                </div>
			                <div class="col-md-3">
                                            <input class="form-control"   
                                            name="timestamp" type="text" 
                                            value=${comment?.dateCreated} readonly>
			                </div>                       

			                <div class="col-md-5">
                                            <textarea class="form-control"  
                                                name="texts" rows="" cols="25" 
                                                readonly  >${comment?.texts}
                                            </textarea>
			                </div>

                            </div>`;
                            
                        
                    };
                    outputDiv.innerHTML = html;

                    html = "";
                    output2Div.innerHTML = html;
                    
                    //alert(`Retrieved ${result.count} records successfully`);
//                    html += `<h3>Views : ${result.views} *****   Likes : ${result.likes}    *****     Dislikes :  ${result.dislikes} *****</h3>`;
//                    output2Div.innerHTML = html;

//                    html += `<h3>Likes:  ${result.likes}</h3>`;
//                    output2Div.innerHTML = html;
//                    html += `<h3>Dislikes:  ${result.dislikes}</h3>`;
//                    output2Div.innerHTML = html;
                    
                    } catch (err) {
                    console.error("Load error:", err);
                    alert("Error reading file: " + err.message);
                
                }
                
                loadPagePostsAndResponses();
            }
            
            async function loadPageComment() {
                const rendPostComment = getComments();
              //  window.reload;
                
                //const rendPosts = getPostsAndResponses();
            }

            async function loadPagePostsAndResponses() {
                //const rendPostComment = getComments();
                //alert ('getPostsAndResponses()');
                const rendPosts = getPostsAndResponses();
            }


            document.addEventListener('DOMContentLoaded',  async (e) => { 
                //e.preventDefault();
                const btn = e.currentTarget;
                
                
                const pv = playVideo('idVideoPlay');
                
//                const pid = btn.getAttribute("data-pid");
//                if (!pid) alert ("pid alert " ); else alert ("pid alert 2" );
//                alert('pid ' + pid);
//                pv = playVideo(pid);
                
               
            });
            async function playVideo2(v) {
             //   alert('1v ' + v);
                //alert ('e ' + e.currentTarget());
                //alert(`1v[0].postId pid${v.postId}`);
                //const video = document.getElementById(v.postId);
//                if (v.id === 'idVideoPlay') 
//                {let pvid = `${v.id}`;}
//                else
//                {let pvid = `pid${v.postId}`;}
                
                let pvid = `pid${v.postId}`;

                const video = document.getElementById(pvid);
                let isPlaying = false;
               // alert(`2v[0].postId pid${v.postId}`);
                
                
                //const video = document.querySelector('.post-video');
                
                let viewRecorded = false;
        //        video.addEventListener('timeupdate', async (e) => {
                if (!video) 
                    {  // alert (`no video found pid${v.postId}` ); 
                        return console.error('no video found');
                        //console.error('no video found');
                    }
                else 
                {
                  //  alert (`video found pid${v.postId}`); 
                //alert ('video found ' + v );
                    video.addEventListener('timeupdate', async () => {
                        //alert('hey playing' + v);
                        console.log("Video is now playing!");
                        isPlaying = true;
//                    const postId = this.getAttribute('data-postId');
//                    const author = this.getAttribute('data-author');
                    

//                            const html = `<pre  id=pre${pvid}>Name: ${v.name.trim()}     Post Id: ${v.postId}     Date: ${v.timestamp}    
//Views:      Liked:      Disliked:    Comments:
//    ${v.views+1}         ${v.likes}           ${v.dislikes}           ${v.comments}</pre>`;
                                
                        updateView();
//                        if  (!viewRecorded && video.currentTime >= 3) { //(!viewRecorded) { //
//                           // alert ('recView ');
//                            var v_recorded = await recordView(v);
//                           // alert ('v_recorded ' + v_recorded.views);
//                            viewRecorded = true;
//                            //const views = `${v.views++}`;
//                            //alert (`recViewed ${pvid} ${v.name} ${v.postId} ${v.timestamp} ${v.likes} ${v.views} ${v.views+1}`);
//                            //if (!pvid.id === 'idVideoPlay') {
//                            
//                                const html =
//                                    `<div class="PostSumm" id=pre${pvid}>    
//                                        <div class="row">                                
//                                            <div class="col-sm-6" >
//                                                <input  type = "label"  id="lblName"  size="40" value = "Name: ${v_recorded.postBy}">                                
//                                            </div>
//                                            <div class="col-sm-2">
//                                                <input   type = "label"  id="lblView" size="10" value = "Views">
//                                            </div>
//                                            <div class="col-sm-2">
//                                                <input   type = "label"  id="lblLike" size="10" value = "Liked">
//                                            </div>
//                                            <div class="col-sm-1">
//                                                <input   type = "label"  id="lblDisLike" size="5" value = "Disliked">
//                                            </div>
//                                        </div>   
//                                                 
//                                        <div class="row">
//                                            <div class="col-sm-6" >
//                                                <input   type = "label"  id="lblNameVal"  size="40" value = "Post Date: ${v_recorded.dateCreated}">                                
//                                            </div>                                
//                                            <div class="col-sm-2">
//                                                <input   type = "label"  id="lblViewVal" size="10" value = ${v_recorded.views}>
//                                            </div>
//                                            <div class="col-sm-2">
//                                                <input   type = "label"  id="lblLikeVal" size="10" value = ${v_recorded.likes}>
//                                            </div>
//                                            <div class="col-sm-1">
//                                                <input   type = "label"  id="lblDisLikeVal" size="5" value = ${v_recorded.dislikes}>
//                                            </div>
//                                        </div>                           
//                                    </div>`;    
//                            
//                            
//                                document.getElementById(`pre${pvid}`).innerHTML = html;
//                                 //   alert('pre${pvid} ' + v_recorded.views +  ' ' + html);
//                        //}
//                            
//                        }
//                        async function recordView(v) {
//                            //alert ('recView 1');
//                            
//                            const recView = await addView2(v);
//                            if (recView) {
//                               // alert ('recView ' + recView.views);
//                                return recView;
//                            }
//                            else {
//                               // alert ('recView ' + 'false');
//                                return false;
//                            
//                            }
//                        }
                        
                    
                    });
                    video.addEventListener('play', async (e) => {
                        //alert('pause, hey');
                        console.log("Video is playing!");
                        //alert("Video is playing!");
                        isPlaying = true;
                       //alert ('stopTimer() ' + isPlaying);

                        if (isPlaying || video.currentTime > 1) {
                            stopTimer();
                        };
//                            const t = localStorage.getItem('videoPlaybackTime');
//                            if (t) {
//                                video.currentTime = +t;
//                                //video.currentTime = parseFloat(t);
//                                localStorage.removeItem('videoPlaybackTime'); //clear after use
//                               }
                        
                    });   
                    
                    video.addEventListener('pause', async (e) => {
                        //alert('pause, hey');
                        console.log("Video paused!");
                        isPlaying = false;
//                        if (isPlaying || video.currentTime > 1) {
//                            startTimer();
//                        };
//                        //Save position
//                        if (video.currentTime > 0) {
//                            localStorage.setItem('videoPlaybackTime', video.CurrentTime);
//                        }
                        
                        if (isPlaying || video.currentTime > 1) {
                            localStorage.setItem('videoPlaybackTime', video.currentTime);
                            startTimer();
                        };
                        
                    });   
                    video.addEventListener('ended', async (e) => {
                        //alert("Video ended!");
                        isPlaying = false;
                        console.log("Video ended!");
                        await updateView();
                        if (isPlaying || video.currentTime > 1) {
                            startTimer();
                        };
                        
                        
                    });   
                    
                    
                    async function updateView() {
//                        if  (!viewRecorded && video.currentTime < 3) { //(!viewRecorded) { //
//                            var v_recorded = await recordView(v);
//                            const rendPostHistory = getPostHist(v_recorded); //mine
//                            viewRecorded = true;
//                        }

                        if  ((!viewRecorded && video.currentTime < 3) || (!viewRecorded && video.currentTime < 3)) { //(!viewRecorded) { //
                           // alert ('recView ');
                            var v_recorded = await recordView(v);
                           // alert ('v_recorded ' + v_recorded.views);
                            viewRecorded = true;
                            //const views = `${v.views++}`;
                            //alert (`recViewed ${pvid} ${v.name} ${v.postId} ${v.timestamp} ${v.likes} ${v.views} ${v.views+1}`);
                            //if (!pvid.id === 'idVideoPlay') {
                            
                                const html =
                                    `<div class="PostSumm" id=pre${pvid}>    
                                        <div class="row">                                
                                            <div class="col-sm-6" >
                                                <input  type = "label"  id="lblName"  size="40" value = "Name: ${v_recorded.postBy}">                                
                                            </div>
                                            <div class="col-sm-2">
                                                <input   type = "label"  id="lblView" size="10" value = "Views">
                                            </div>
                                            <div class="col-sm-2">
                                                <input   type = "label"  id="lblLike" size="10" value = "Liked">
                                            </div>
                                            <div class="col-sm-1">
                                                <input   type = "label"  id="lblDisLike" size="5" value = "Disliked">
                                            </div>
                                        </div>   
                                                 
                                        <div class="row">
                                            <div class="col-sm-6" >
                                                <input   type = "label"  id="lblNameVal"  size="40" value = "Post Date: ${v_recorded.dateCreated}">                                
                                            </div>                                
                                            <div class="col-sm-2">
                                                <input   type = "label"  id="lblViewVal" size="10" value = ${v_recorded.views}>
                                            </div>
                                            <div class="col-sm-2">
                                                <input   type = "label"  id="lblLikeVal" size="10" value = ${v_recorded.likes}>
                                            </div>
                                            <div class="col-sm-1">
                                                <input   type = "label"  id="lblDisLikeVal" size="5" value = ${v_recorded.dislikes}>
                                            </div>
                                        </div>                           
                                    </div>`;    
                            
                            
                                document.getElementById(`pre${pvid}`).innerHTML = html;
                                 //   alert('pre${pvid} ' + v_recorded.views +  ' ' + html);
                        //}
                            
                        }

                        async function recordView(v) {
                            //alert ('recView 1');
                            //const recView = addView();
                            const recView = await addView2(v);                            
                            
                            if (recView) {
                            //    alert ('recView ' + recView.views);
                                return recView;
                            }
                            else {
                               // alert ('recView ' + 'false');
                                return false;
                            
                            }
                            
                        }
                        
                    }
                    
                    //prevent alert on refresh/close/navigate
//                    video.addEventListener('beforeunload', async (e) => {
//                        //alert('pause, hey');
//                        if (isPlaying) {
//                            
//                            localStorage.setItem('videoPlaybackTime', video.currentTime);
//                            //cancel the event
//                            e.preventDefault();
//                            //required for standard behavior
//                            e.returnValue = 'Video is still playing! Are you sure you want to refresh or leave?';
//                            return e.returnValue;
//                        };
//                        //Save position
//                        if (video.currentTime > 0) {
//                            localStorage.setItem('videoPlaybackTime', video.CurrentTime);
//                        }
//                        //Restore position
//                        window.addEventListener('load', () => {
//                            const t = localStorage.getItem('videoPlaybackTime');
//                            if (t) {
//                                video.currentTime = +t;
//                                //video.currentTime = parseFloat(t);
//                                localStorage.removeItem('videoPlaybackTime'); //clear after use
//                               }
//                        });
//                        //console.log("Video paused!");
//                    });   
                    //Optional: Intercept refresh keys
                    video.addEventListener('keydown', async (e) => {
                        //alert('pause, hey');
                        if (!isPlaying) {
                            return;
                        };
                        //F5 or Ctrl+R or Cmd+R
                        if (e.key === 'F5' || ((e.ctrlKey || e.metaKey) && e.key === 'r')) {
                            e.preventDefault();
                            const confirmLeave = confirm('! Video is still playing!\nRefresh anyway?');
                            if (confirmLeave) {
                                //Jewt it happen
                                window.location.reload();
                            }
                            
                        }
                        //console.log("Video paused!");
                    });   

                }
                
                
            }
            
            async function playVideo(vId) {
                //alert('1v ' + v);
                
                const video = document.getElementById(vId);
                let isPlaying = false;
                
                //const video = document.querySelector('.post-video');
                
                let viewRecorded = false;
        //        video.addEventListener('timeupdate', async (e) => {
                if (!video) 
                    {   //alert ('no video found ' + v ); 
                        return console.error('no video found');
                        //console.error('no video found');
                    }
                else 
                {
                    //{alert ('video found ' + v); }
                //alert ('video found ' + v );
                
                    video.addEventListener('timeupdate', async  () => {
                       // alert('hey playing' + vId);
                        console.log("Video is now playing!");
                        isPlaying = true;

                        //alert ('stopTimer2() ' + isPlaying);

//                        if (isPlaying || video.currentTime > 1) {
//                            stopTimer();
//                        };
                        
//                    const postId = this.getAttribute('data-postId');
//                    const author = this.getAttribute('data-author');
                        //await updateView();
                        if  (!viewRecorded && video.currentTime >= 3) { //(!viewRecorded) { //
                            //recordView();
                            
                            var v_recorded = await recordView();
                            
                            const rendPostHistory = getPostHist(v_recorded); //mine
                            viewRecorded = true;
                        }
                        async function recordView() {
                            //alert ('recView 1');
                            //const recView = addView();
                            const recView = await addView();                            
                            
                            if (recView) {
                            //    alert ('recView ' + recView.views);
                                return recView;
                            }
                            else {
                               // alert ('recView ' + 'false');
                                return false;
                            
                            }
                            
                        }
                    
                    });
//                    video.addEventListener('pause', async (e) => {
//                        //alert('pause, hey');
//                        console.log("Video paused!");
//                    });   
                    video.addEventListener('play', async (e) => {
                        //alert('pause, hey');
                        console.log("Video is playing!");
                        //alert("Video is playing!");
                        isPlaying = true;
                       //alert ('stopTimer() ' + isPlaying);

                        if (isPlaying || video.currentTime > 1) {
                            stopTimer();
//                            const t = localStorage.getItem('videoPlaybackTime');
//                            if (t) {
//                                video.currentTime = +t;
//                                //video.currentTime = parseFloat(t);
//                                localStorage.removeItem('videoPlaybackTime'); //clear after use
//                               }
                            
                        };
//                                                 const t = localStorage.getItem('videoPlaybackTime');
//                            if (t) {
//                                //video.currentTime = +t;
//                                video.currentTime = parseFloat(t);
//                                localStorage.removeItem('videoPlaybackTime'); //clear after use
//                               }
   
                    });   

                    video.addEventListener('pause', async (e) => {
                       // alert('Video paused');
                        console.log("Video paused!");
                        isPlaying = false;
                        if (isPlaying || video.currentTime > 1) {
                            localStorage.setItem('videoPlaybackTime', video.currentTime);
                            startTimer();
                        };
                     //Save position
                       
//                        if (video.currentTime > 0) {
//                            localStorage.setItem('videoPlaybackTime', video.currentTime);
//                            
//                        }
//                        alert ('localStorage.getItem ' + localStorage.getItem('videoPlaybackTime') + ' ' + video.currentTime);
                        
                        
                    });   
                    video.addEventListener('ended', async (e) => {
                        //alert('Video ended');
                        isPlaying = false;
                        console.log("Video ended!");
                        await updateView();
                        if (isPlaying || video.currentTime > 1) {
                            localStorage.setItem('videoPlaybackTime', video.currentTime);
                            startTimer();
                        };
                        
    
                        
                    });   
                    
                    async function updateView() {
                        if  (!viewRecorded && video.currentTime < 3) { //(!viewRecorded) { //
                            var v_recorded = await recordView();
                            const rendPostHistory = getPostHist(v_recorded); //mine
                            viewRecorded = true;
                        }
                        async function recordView() {
                            //alert ('recView 1');
                            //const recView = addView();
                            const recView = await addView();                            
                            
                            if (recView) {
                            //    alert ('recView ' + recView.views);
                                return recView;
                            }
                            else {
                               // alert ('recView ' + 'false');
                                return false;
                            
                            }
                            
                        }
                        
                    }
                    
//                    window.addEventListener('load', () => {
//                        alert('load, hey');
//                        const t = localStorage.getItem('videoPlaybackTime');
//                        if (t) {
//                            //video.currentTime = +t;
//                            video.currentTime = parseFloat(t);
//                            localStorage.removeItem('videoPlaybackTime'); //clear after use
//                            }
//                    });
//                    
//                    //prevent alert on refresh/close/navigate
//                    video.addEventListener('beforeunload',  function (e) {
//                        alert('beforeunload, hey');
//                        if (isPlaying || video.currentTime > 1) {
//                            
//                            localStorage.setItem('videoPlaybackTime', video.currentTime);
//                            //cancel the event
//                            e.preventDefault();
//                            if (!isPlaying) return;
//                            //required for standard behavior
//                            e.returnValue = 'Video is still playing! Are you sure you want to refresh or leave?';
//                            return e.returnValue;
//                        };
//                        //Save position
//                        if (video.currentTime > 0) {
//                            localStorage.setItem('videoPlaybackTime', video.currentTime);
//                        }
//                        //Restore position
//                        //console.log("Video paused!");
//                    });

                    
                    //Optional: Intercept refresh keys
                    video.addEventListener('keydown', async (e) => {
                        //alert('pause, hey');
                        if (!isPlaying) {
                            return;
                        };
                        //F5 or Ctrl+R or Cmd+R
                        if (e.key === 'F5' || ((e.ctrlKey || e.metaKey) && e.key === 'r')) {
                            e.preventDefault();
                            const confirmLeave = confirm('! Video is still playing!\nRefresh anyway?');
                            if (confirmLeave) {
                                //Jewt it happen
                                window.location.reload();
                            }
                            
                        }
                        //console.log("Video paused!");
                    });  
//                    startTimer();

               // isPlaying = false;

                }
                
                
            }
          

//            document.getElementById('idVideoPlay').addEventListener('timeupdate', async (e) => {
//                    alert('Video is now playing!');
//                    console.log("Video is now playing!");
////                    const postId = this.getAttribute('data-postId');
////                    const author = this.getAttribute('data-author');
//                    
//                    if (!viewRecorded ) {
//                        recordView();
//                        viewRecorded = true;
//                        //alert ('recView ');
//                    }
//                    function recordView() {
//                        //alert ('recView 1');
//                        const recView = addView();
//                    }
//            });
            

           
            async function addPost(e) {
	
                //e.preventDefault();
                const formData = new FormData();
                //alert('timestamp');
                //formData.append("timestamp", timestampField.value);
                formData.append("name", nameField.value);
                formData.append("title", titleField.value);
                formData.append("texts", textsField.value);
                
                formData.append("file", fileField.files[0]);
                formData.append("fileImg", fileImgField.files[0]);
                formData.append("fileVideo", fileVideoField.files[0]);
                
                try
                {    
                    
                    const res = await fetch(`${BACKEND_URL}/addPost`, {
                        method: 'POST',
                        body: formData //if sending text/data + files
                       
                        //body: JSON.stringify(userData) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
        //        alert('resultData ' );
                    const resultData =  await res.json(); 
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
               //     alert('resultData.success ' + resultData.success);
                    if (resultData.success) {
                        resultData.data.texts="";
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
            
            async function addComment(e) {
                const urlParams = new URLSearchParams(window.location.search);

                e.preventDefault();
                //alert("id " );
//                const id = urlParams.get('postId');
                const id = postObj.postId; //urlParams.get('postId');
//                
//                alert("id " + id);
                
                const postData = {
                        postId : id , //urlParams.get('postId'),
                        name: postObj.name, //urlParams.get('postBy'), //urlParams.get('postBy'),
                        title: postObj.title, //urlParams.get('title'),
                        texts: postObj.texts, //urlParams.get('texts'),
                        timestamp: postObj.timestamp, //urlParams.get('timestamp'),
                        dateCreated: postObj.dateCreated, //urlParams.get('timestamp'),
                        
                        
                        vidSrc: postObj.vidSrc, //urlParams.get('vidSrc'),
                        user: appUser //urlParams.get('user')
                        //fileImg: files[0].fileImg.path,                        
//                        views: result.views,
//                        likes: result.likes,
//                        dislikes: result.dislikes
                    };

//                alert(`id ${postData.postId} ${postData.user} `    );
//                alert("document.getElementById('commentTexts') " + document.getElementById('commentTexts').value); 

                const formData = new FormData();
                
                const commentTextsField = document.getElementById("commentTexts");
                //const userField = document.getElementById("user");
                //commentTextsField.value = postData.texts;
                //userField.value = postData.user;
                
                
                //formData.append("timestamp", timestampField.value);
                //formData.append("postId", id);
                //formData.append("commentBy", userField.value);
                //formData.append("commentTexts", commentTextsField.value);
                
                
                
                try
                {    
                    //alert(user.idPic.path);
                    //alert(`${BACKEND_URL}/addComment/${id}`);
                    const res = await fetch(`${BACKEND_URL}/addComment/${id}`, {
                        method: 'POST',
                        //body: formData //if sending text/data + files
                        headers: {"Content-Type": "application/json"}, 
			body: JSON.stringify({commentTexts: commentTextsField.value, 
                                              user: postData.user,
                                              postBy: postData.name,
                                              title: postData.title,
                                              texts: postData.texts,
                                              postTimestamp: postData.timestamp,
                                              dateCreated: postData.dateCreated,
                                              vidSrc: postData.vidSrc,
                                              idPic: user.idPic.path
                                          }) 

                        //body: JSON.stringify({commentTextsField.value, postData.user }) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                    const resultData =  await res.json(); 
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
//                    alert('resultData.success ' + resultData.success);
                    if (resultData.success) {
                        const rendComments =  getComments();
                        commentTextsField.value = "";
			//document.getElementById("outputComments").textContent = resultData.message; //+   
                                //' data.file.filename ' + data.file.filename +
                                //' data.file.originalfilename ' + data.file.originalname +
                               // ' data.file.path ' + data.file.path ;
                    }			
                    else {
                        throw new Error(`Data error: ${resultData.message} `);
			}
		} //try	
                catch (err) {
                    document.getElementById("outputComments").textContent = "Error: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }
            
            async function backToMainPage(e) {
                //alert("event")
                e.preventDefault();
//                userJSON = encodeURIComponent(JSON.stringify(resultData.userData));
                //window.location.href="http://localhost:3300/index.html?userData=" + userJSON; //UseTheApp

                window.open(`https://postitapp-76uq.onrender.com/index.html?userData=${userJSON}`,`_self`);
            }
            
            async function addLike(e) {
                const urlParams = new URLSearchParams(window.location.search);

                e.preventDefault();
                //alert("id " );
                const id = postObj.postId; //urlParams.get('postId');
                const user  = postObj.postId;  //urlParams.get('user');
                const name = postObj.name; //urlParams.get('postBy');
                const timestamp = postObj.timestamp; //urlParams.get('timestamp');
                const dateCreated = postObj.dateCreated; //urlParams.get('timestamp');
                
                const title = postObj.title; //urlParams.get('title');
                
//                const postData = {
//                        postId : urlParams.get('postId'),
//                        name: urlParams.get('postBy'),
//                        title: urlParams.get('title'),
//                        timestamp: urlParams.get('timestamp'),
//                        vidSrc: urlParams.get('vidSrc'),
//                        user: `${appUser}`, //urlParams.get('user')
//                    };


//                alert("id " + id);
                
//                const postData = {
//                        postId : urlParams.get('postId'),
//                        name: urlParams.get('postBy'),
//                        title: urlParams.get('title'),
//                        texts: urlParams.get('texts'),
//                        timestamp: urlParams.get('timestamp'),
//                        vidSrc: urlParams.get('vidSrc'),
//                        user: urlParams.get('user')
//                    };
                
                try
                {    
                    //alert(`${BACKEND_URL}/addComment/${id}`);
                    const res = await fetch(`${BACKEND_URL}/addLike/${id}`, {
                        method: 'POST',
                        //body: formData //if sending text/data + files
                        headers: {"Content-Type": "application/json"}, 
//			body: JSON.stringify({ user: user}) 
			body: JSON.stringify({postId: id,
                                              user: user,
                                              postBy: name,
                                              title: title,
                                              postTimestamp: timestamp,
                                              dateCreated: dateCreated
                                          }) 
                        

                        //body: JSON.stringify({commentTextsField.value, postData.user }) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                    const resultData =  await res.json(); 
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
//                    alert('resultData.success ' + resultData.success);
                    if (resultData.success) {
                        alert ('You liked it, Thank you.');
                        //alert ('resultData.responses.likes.length ' + resultData.data[id].responses.likes.length );
                        const postData = {
                            postId:  id,
                            postBy: name,
                            user: user,
                            timestamp: timestamp, 
                            dateCreated: dateCreated,
                            title: title,
                            views: resultData.data[id].responses.views.length,
                            likes: resultData.data[id]?.responses.likes.length,
                            dislikes: resultData.data[id]?.responses.dislikes.length
                        };
                       // alert ('hist ' + ' ' + postData.postId + ' ' + postData.postBy + ' ' + postData.user + ' ' + postData.timestamp + ' '  + postData.views + ' ' + postData.likes + ' ' + postData.dislikes);
                        const rendPostHistory = getPostHist(postData);
                        //alert ('rendPostHistory');
                        
			//document.getElementById("outputComments").textContent = resultData.message; //+   
                                //' data.file.filename ' + data.file.filename +
                                //' data.file.originalfilename ' + data.file.originalname +
                               // ' data.file.path ' + data.file.path ;
                    }			
                    else {
                        throw new Error(`Data error: ${resultData.message} `);
			}
		} //try	
                catch (err) {
                    document.getElementById("outputComments").textContent = "Error: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }

            async function addDislike(e) {
                const urlParams = new URLSearchParams(window.location.search);

                e.preventDefault();
                //alert("id " );
                
                const id = postObj.postId; //urlParams.get('postId');
                const user = appUser; //urlParams.get('user');
                const name = postObj.name; //urlParams.get('postBy');
                const timestamp = postObj.timestamp; //urlParams.get('timestamp');
                const dateCreated = postObj.dateCreated; //urlParams.get('timestamp');dateCreated
                
                
                const title = postObj.title; //urlParams.get('title');
                
//                alert("id " + id);
                
//                const postData = {
//                        postId : urlParams.get('postId'),
//                        name: urlParams.get('postBy'),
//                        title: urlParams.get('title'),
//                        texts: urlParams.get('texts'),
//                        timestamp: urlParams.get('timestamp'),
//                        vidSrc: urlParams.get('vidSrc'),
//                        user: urlParams.get('user')
//                    };
                
                try
                {    
                    //alert(`${BACKEND_URL}/addComment/${id}`);
                    const res = await fetch(`${BACKEND_URL}/addDislike/${id}`, {
                        method: 'POST',
                        //body: formData //if sending text/data + files
                        headers: {"Content-Type": "application/json"}, 
//			body: JSON.stringify({ user: user}) 
			body: JSON.stringify({postId: id,
                                              user: user,
                                              postBy: name,
                                              title: title,
                                              postTimestamp: timestamp,
                                              dateCreated: dateCreated
                                          }) 


                        //body: JSON.stringify({commentTextsField.value, postData.user }) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                    const resultData =  await res.json(); 
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
//                    alert('resultData.success ' + resultData.success);
                    if (resultData.success) {
                        alert ('You disliked it, Thank you for honesty.');
                        const postData = {
                            postId:  id,
                            postBy: name,
                            user: user,
                            timestamp: timestamp, 
                            dateCreated: dateCreated,
                            title: title, 
                            views: resultData.data[id].responses.views.length,
                            likes: resultData.data[id]?.responses.likes.length,
                            dislikes: resultData.data[id]?.responses.dislikes.length
                        };
                        
                        //alert ('hist ' + postData.views + ' ' + postData.likes + ' ' + postData.dislikes);
                        const rendPostHistory = getPostHist(postData);
                        
                        //const rendPostHistory = getComments();;
                        
			//document.getElementById("outputComments").textContent = resultData.message; //+   
                                //' data.file.filename ' + data.file.filename +
                                //' data.file.originalfilename ' + data.file.originalname +
                               // ' data.file.path ' + data.file.path ;
                    }			
                    else {
                        throw new Error(`Data error: ${resultData.message} `);
			}
		} //try	
                catch (err) {
                    document.getElementById("outputComments").textContent = "Error: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }
            
            async function addView2(postData) {
               //alert('e.currentTarget() ' + e.currentTarget());
                //const pVideo = e.currentTarget();
                //console.log(`${appUser}`);
                const id = postData.postId;//pVideo.getAttribute("data-pid");
                const user = appUser; //btn.getAttribute("data-user");                    
                const name = postData.name;
                const timestamp = postData.timestamp;
                const dateCreated = postData.dateCreated;
                
                const title = postData.title;
//                    const videoSrc = btn.getAttribute("data-videoSrc");
                
                
                //const urlParams = new URLSearchParams(window.location.search);

                //e.preventDefault();
                //alert("id " );
//                const id = urlParams.get('postId');
//                const user = `${appUser}`; //urlParams.get('user');
//                const name = urlParams.get('postBy');
//                const timestamp = urlParams.get('timestamp');
//                const title = urlParams.get('title');
                
                try
                {    
                    //alert(`${BACKEND_URL}/addView/${id}`);
//                    const formData = new FormData();
//                    formData.append("user",  `${user}`);
//                    alert(`user ${user}`);
                    const res = await fetch(`${BACKEND_URL}/addView/${id}`, {
                        method: 'POST',
//                        body: formData //if sending text/data + files
                        headers: {"Content-Type": "application/json"}, 
//			body: JSON.stringify({ user: user}) 
                        //body: JSON.stringify({commentTextsField.value, postData.user }) //if sending only text/data no files
			body: JSON.stringify({postId: id,
                                              user: user,
                                              postBy: name,
                                              title: title,
                                              postTimestamp: timestamp,
                                              dateCreated: dateCreated
                                              
                                          }) 
                        
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                    const resultData =  await res.json(); 
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
                  //  alert('resultData.success ' + resultData.success);
                    if (resultData.success) {
                        //alert ('You liked it, Thnnk you.');
                        //alert ('resultData.responses.likes.length ' + resultData.data[id].responses.likes.length );
                        const postData = {
                            postId:  id,
                            postBy: name,
                            user: user,
                            timestamp: timestamp, 
                            dateCreated: dateCreated,
                            title: title,
                            views: resultData.data[id].responses.views.length,
                            likes: resultData.data[id]?.responses.likes.length,
                            dislikes: resultData.data[id]?.responses.dislikes.length
                        };
                        // alert ('postData.views ' + postData.views);
                        return postData;
                        //alert ('postData.views ' + postData.views);
                      //  alert ('hist ' + ' ' + postData.postId + ' ' + postData.postBy + ' ' + postData.user + ' ' + postData.timestamp + ' '  + postData.views + ' ' + postData.likes + ' ' + postData.dislikes);
                        //const rendPostHistory = getPostHist(postData);
                        //alert ('rendPostHistory');
                        
			//document.getElementById("outputComments").textContent = resultData.message; //+   
                                //' data.file.filename ' + data.file.filename +
                                //' data.file.originalfilename ' + data.file.originalname +
                               // ' data.file.path ' + data.file.path ;
                    }			
                    else {
                        throw new Error(`Data error: ${resultData.message} `);
                        return false;
			}
		} //try	
                catch (err) {
                    document.getElementById("outputComments").textContent = "Error: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }
            
            async function addView() {
                const urlParams = new URLSearchParams(window.location.search);

                //e.preventDefault();
                //alert("id " );
                
                const id = postObj.postId; //urlParams.get('postId');
                const user = appUser; //urlParams.get('user');
                const name = postObj.name; //urlParams.get('postBy');
                const timestamp = postObj.timestamp; //urlParams.get('timestamp');
                const dateCreated = postObj.dateCreated; //urlParams.get('timestamp');
                
                const title = postObj.title; //urlParams.get('title');
                
                try
                {    
                    //alert(`${BACKEND_URL}/addComment/${id}`);
                    const res = await fetch(`${BACKEND_URL}/addView/${id}`, {
                        method: 'POST',
                        //body: formData //if sending text/data + files
                        headers: {"Content-Type": "application/json"}, 
			body: JSON.stringify({ user: user}) 
                        //body: JSON.stringify({commentTextsField.value, postData.user }) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                    const resultData =  await res.json(); 
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
//                    alert('resultData.success ' + resultData.success);
                    if (resultData.success) {
                        //alert ('You liked it, Thnnk you.');
                        //alert ('resultData.responses.likes.length ' + resultData.data[id].responses.likes.length );
                        const postData = {
                            postId:  id,
                            postBy: name,
                            user: user,
                            timestamp: timestamp, 
                            dateCreated: dateCreated,
                            title: title,
                            views: resultData.data[id].responses.views.length,
                            likes: resultData.data[id]?.responses.likes.length,
                            dislikes: resultData.data[id]?.responses.dislikes.length
                        };
                        //alert ('hist ' + ' ' + postData.postId + ' ' + postData.postBy + ' ' + postData.user + ' ' + postData.timestamp + ' '  + postData.views + ' ' + postData.likes + ' ' + postData.dislikes);
                        //const rendPostHistory = getPostHist(postData);
                        //alert ('rendPostHistory');
                        return postData;
                        
			//document.getElementById("outputComments").textContent = resultData.message; //+   
                                //' data.file.filename ' + data.file.filename +
                                //' data.file.originalfilename ' + data.file.originalname +
                               // ' data.file.path ' + data.file.path ;
                    }			
                    else {
                        //alert('success = ' + resultData.success);
                        throw new Error(`Data error: ${resultData.message} `);
                        
                        return false;
			}
		} //try	
                catch (err) {
                    document.getElementById("outputComments").textContent = "Error: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }
            
            async function getUserPic(userId) {
  		try {
                  // alert (`${BACKEND_URL}/getUserPic/${userId.trim()}`);
                    const response = await fetch(`${BACKEND_URL}/getUserPic/${userId}`,{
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
            
            
            
