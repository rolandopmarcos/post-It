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
                    //alert('getPostsAndResponses - userName ' + userName);
                    for (const key in result.data) {
                            if (postItemCount >= 10)
                                break;
                            else {
                                //console.log('postItemCount : ' + postItemCount);
                                postItemCount++;
                            };
                            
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
                        
                        
                        //const pv = await playVideo(postVideo);
                        postDataArr.forEach( (postData) => {
                            playVideo2( postData);
                  //          alert(`playVideo(${pvid})`);
                            //console.log(`playVideo2(${postData}`);
                        } );
                        
                   // });
                    
                    } catch (err) {
                    console.error("Load error:", err + " " + "in getPostsAndResponses");
                    //alert("Error reading file: " + err.message);
                }                
            }

