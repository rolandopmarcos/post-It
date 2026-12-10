    	   //replace eoth your render backend url 
           //const BACKEND_URL = "http://localhost:3000/";
            const BACKEND_URL = "";
//          const BACKEND_URL = "https://your-backend-name.onrender.com";
			//const user = document.getElementById("user").value;
            //user detail
            const idField = document.getElementById("id");				
            const userField = document.getElementById("user");
            const nameField = document.getElementById("name");
            const loginField = document.getElementById("login");
            const passwordField = document.getElementById("password");
            const emailField = document.getElementById("email");
            
            const firstNameField = document.getElementById("firstName");
            const middleNameField = document.getElementById("middleName");
            const lastNameField = document.getElementById("lastName");
            const suffixNameField = document.getElementById("suffixName");
            const ageField = document.getElementById("age");
            const genderField = document.getElementById("gender");
            const birthDateField = document.getElementById("birthDate");
            const placeOfBirthField = document.getElementById("placeOfBirth");
            const personalWebSiteField = document.getElementById("personalWebSite");

            //contact detail
            const phoneNumberField = document.getElementById("phoneNumber");
            const homePhoneNumberField = document.getElementById("homePhoneNumber");
            
            //address detail
            const houseNumberField = document.getElementById("houseNumber");
            const bldgNumberField = document.getElementById("bldgNumber");
            const brgyNumberField = document.getElementById("brgyNumber");
            const streetNumberField = document.getElementById("streetNumber");
            const streetNameField = document.getElementById("streetName");
            const regionField = document.getElementById("region");
            const cityField = document.getElementById("city");
            const countryField = document.getElementById("country");
            
            
            //company detail
            const professionField = document.getElementById("profession");
            const companyField = document.getElementById("company");
            const companyPhoneField = document.getElementById("companyPhone");
            const companyPlaceField = document.getElementById("companyPlace");
            const companyWebSiteField = document.getElementById("companyWebSite");
            
            
            const outputUserFoundField = document.getElementById("outputUserFound");
            const btnfetchUserField = document.getElementById("btnFetchUser");
            const btndeleteUserField = document.getElementById("btnDeleteUser");
            const btnaddUserField = document.getElementById("btnAddUser");
            const requestField = document.getElementById("s_request");
            const fileField = document.getElementById("file");
            const fileNameField = document.getElementById("fileName");
            const fileImgField = document.getElementById("fileImg");
            const fileImgNameField = document.getElementById("fileImgName");
            const fileVideoField = document.getElementById("fileVideo");
            const fileVideoNameField = document.getElementById("fileVideoName");

            const idpicField = document.getElementById("idpic");
            const idVideoField = document.getElementById("idVideo");
            

            //data creation
            const createdByField = document.getElementById("createdBy");
            const dateCreatedField = document.getElementById("dateCreated");

            
            //change event file field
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
               if (this.files.length > 0) {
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
            
            document.getElementById("userForm").addEventListener('submit', async (e) => {
                e.preventDefault();
                const formData = new FormData(e.targert);
                try{
                    const res = await fetch ('/addUSer', {
                        method: 'POST',
                        body: formData //
                    });
                    const result = await res.json();
                    comsole.log("Saved: ", result);
                    
                }
                catch (err)
                {
                    comsole.error("Error:", err);
                }
            });
 
            window.onload = function(){
                idVideoField.src = fileVideoNameField.value;
                idpicField.src = fileImgNameField.value;
            };


            async function sendData() {
		const value = document.getElementById("item").value;
		try {
                    const res = await fetch(`${BACKEND_URL}/save-record`, 
                    {
                        method: "POST",
			headers: {"Content-Type": "application/json"}, 
			body: JSON.stringify({content: value}) 
                    });

                    const data = await res.json(); // now safe
                    document.getElementById("result").textContent = data.message;
		}	
		catch (err) {
                    document.getElementById("result").textContent = "Error: " + err + " " + JSON.stringify({content: value});
		}
	   }

            async function sendRequest() {
		const request_value = requestField.value.trim();
                
		try {
                    //e.preventDefault();
                    alert("request 0 " + request_value);
//                    const res = await fetch(`${BACKEND_URL}/${request_value`, 
                    if (request_value === "s_find")
                    {
  
                        const res = await fetch(`${BACKEND_URL}/${idField.value.trim()}`);
                    }
                    else if (request_value === "s_add")
                    {
                        //const res = await fetch(`${BACKEND_URL}/addUser}`);
                        const res = await fetch(`${BACKEND_URL}/addUser`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: res.json()
                        });
                        
                    }
                    /*
                    else if (request_value === "s_delete")
                    {
                        const res = await fetch(`${BACKEND_URL}/deleteUser/${idField.value.trim()}`);
                    }
                    else if (request_value === "s_add")
                    {
                        //const res = await fetch(`${BACKEND_URL}/addUser}`);
                        const res = await fetch(`${BACKEND_URL}/addUser`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: res.json()
                        });
                        
                    }
                    else (request_value === "s_edit")
                    {
//                        const res = await fetch(`${BACKEND_URL}/saveUser}`);
                        const res = await fetch(`${BACKEND_URL}/editUser`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: res.json()
                        });
                        
                    }
            */
                         alert("res.status " + res.status);  
                        const data = await res.json(); // now safe
                        alert("request 2" + request_value);
  
                    console.log('res ' + res.status());
                    console.log('data ' + data.message);
                    
                    document.getElementById("result").textContent = data.message;
            
                    
		}	
		catch (err) {
                    document.getElementById("result").textContent = "Error: " + err ;
		}
	   }


            async function findData(e) {
		try {
   //                 alert('x');
                e.preventDefault();  
 //               alert(`res${BACKEND_URL}/${idField.value.trim()}`);
                const res = await fetch(`${BACKEND_URL}/${idField.value.trim()}`);
                /*
                    if (!res.ok) 
                        { alert('!res.ok');
                            throw new Error(`Server error: ${res.status} `);}
                        else
							{
            	*/
                const data =  await res.json();
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
                    if (data.success) {
//			userField.value = data.user;
//			nameField.value = data.name;
//			passwordField.value = data.password;
//			professionField.value = data.profession;
			//idField.value = data.id;
                        
                        loadRecordToForm(data); //savedRecord from sent back;
                        
					}
                    else {
                        idpicField.src = '';
                        idVideoField.src = '';
			userField.value = '';
			nameField.value = '';
                        loginField.value = '';
			passwordField.value = '';
			//idField.value = data.id;
			//alert(data.success || 'no data found.');
        		emailField.value = '';
        		firstNameField.value = '';
        		middleNameField.value = '';
                        lastNameField.value = '';
                        suffixNameField.value = '';
                        ageField.value = '';
                        genderField.value = '';
                        birthDateField.value = '';
                        personalWebSiteField.value = '';
                        //contact
                        phoneNumberField.value = '';
                        homePhoneNumberField.value = '';
                
                        //address
                        houseNumberField.value = '';
                        bldgNumberField.value = '';
                        brgyNumberField.value = '';
                        streetNumberField.value = '';
                        streetNameField.value = '';
                        regionField.value = '';
                        cityField.value = '';
                        countryField.value = '';

                        //company detail
                        professionField.value = '';
                        companyField.value = '';
                        companyPhoneField.value = '';
                        companyPlaceField.value = '';
                        companyWebSiteField.value = '';
                        
                        createdByField.value = '';
                        dateCreatedField.value = '';
                        
                        
                        loadRecordToForm(data);
//                        document.getElementById("file-display").innerHTML = "";
                        document.getElementById("existing-file-name").value =  "";
                        document.getElementById("existing-file-path").value =  "";
                        document.getElementById("existing-file-original").value =  "";
                        document.getElementById("existing-file-url").value =  "";
                        fileNameField.value = "";
                        
//                        document.getElementById("fileImg-display").innerHTML = "";
                        document.getElementById("existing-fileImg-name").value =  "";
                        document.getElementById("existing-fileImg-path").value =  "";
                        document.getElementById("existing-fileImg-original").value =  "";
                        document.getElementById("existing-fileImg-url").value =  "";
                        fileImgNameField.value = "";
                        
//                        document.getElementById("fileVideo-display").innerHTML = "";
                        document.getElementById("existing-fileVideo-name").value =  "";
                        document.getElementById("existing-fileVideo-path").value =  "";
                        document.getElementById("existing-fileVideo-original").value =  "";
                        document.getElementById("existing-fileVideo-url").value =  "";
                        fileVideoNameField.value = "";
                        
                        throw new Error(`Data error: ${data.message} `);
			}
	
					//}
            } //try	
            catch (err) {
                document.getElementById("result").textContent = "Error1: " + err + " " ;
//                alert('outerror' + "Error: " + err + " ");
				}
            }

            async function loadRecordToForm(data) {
                //alert(' data.userData.user ' + data.userData.user);
                userField.value = data.userData.user;
		nameField.value = data.userData.name;
                loginField.value = data.userData.login;
		passwordField.value = data.userData.password;
		emailField.value = data.userData.email;
		firstNameField.value = data.userData.firstName;
		middleNameField.value = data.userData.middleName;
                lastNameField.value = data.userData.lastName;
                suffixNameField.value = data.userData.suffixName;
                ageField.value = data.userData.age;
                genderField.value = data.userData.gender;
                birthDateField.value = data.userData.birthDate;
                personalWebSiteField.value = data.userData.personalWebSite;
                //contact
                phoneNumberField.value = data.userData.phoneNumber;
                homePhoneNumberField.value = data.userData.homePhoneNumber;
                
                //address
                houseNumberField.value = data.userData.houseNumber;
                bldgNumberField.value = data.userData.bldgNumber;
                brgyNumberField.value = data.userData.brgyNumber;
                streetNumberField.value = data.userData.streetNumber;
                streetNameField.value = data.userData.streetName;
                regionField.value = data.userData.region;
                cityField.value = data.userData.city;
                countryField.value = data.userData.country;

                //company detail
                professionField.value = data.userData.profession;
                companyField.value = data.userData.company;
                companyPhoneField.value = data.userData.companyPhone;
                companyPlaceField.value = data.userData.companyPlace;
                companyWebSiteField.value = data.userData.companyWebSite;
                
                //data creation
                createdByField.value = data.userData.createdBy;
                dateCreatedField.value = data.userData.dateCreated;
        
                if (data.files.file){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("file-display").innerHTML = 
//                            `<a href=${data.files.file.url} target="_blank"> ${data.files.file.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing-file-name").value =  data.files.file.filename;
                    document.getElementById("existing-file-path").value =  data.files.file.path;
                    document.getElementById("existing-file-original").value =  data.files.file.originalname;
                    document.getElementById("existing-file-url").value =  data.files.file.url;
                    fileNameField.value = data.files.file.originalname;
                }
                else {
//                    document.getElementById("file-display").textContent =  ""; //clear if no file
                    fileNameField.value = "";
                }
            
            
                if (data.files.fileImg){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("fileImg-display").innerHTML = 
//                            `<a href=${data.files.fileImg.url} target="_blank"> ${data.files.fileImg.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing-fileImg-name").value =  data.files.fileImg.filename;
                    document.getElementById("existing-fileImg-path").value =  data.files.fileImg.path;
                    document.getElementById("existing-fileImg-original").value =  data.files.fileImg.originalname;
                    fileImgNameField.value = data.files.fileImg.originalname;
                    idpicField.src = data.files.fileImg.path;//fileImgNameField.value; //data.files.fileImg.path;
//                    alert('idpicField ' + idpicField.id + ' ' + idpicField.src + ' x ' + idpicField.name + ' x ' + fileImgNameField.value);
                    idpicField.load;
                    idpicField.onload = () => alert('loaded.');
                    idpicField.onerror = () => alert('err.' + idpicField.src);
                    //alert('idpicField.load() ' + idpicField.load);
                    



            
                    //alert(' idpicField.value ' + idpicField.value + ' ' + idpicField.src);
                }
                else {
//                    document.getElementById("fileImg-display").textContent =  ""; //clear if no file;
                    fileImgNameField.value = "";
                    idpicField.src = "";
                }
                
                
                if (data.files.fileVideo){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("fileVideo-display").innerHTML = 
//                            `<a href=${data.files.fileVideo.url} target="_blank"> ${data.files.fileVideo.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing-fileVideo-name").value =  data.files.fileVideo.filename;
                    document.getElementById("existing-fileVideo-path").value =  data.files.fileVideo.path;
                    document.getElementById("existing-fileVideo-original").value =  data.files.fileVideo.originalname;
                    fileVideoNameField.value = data.files.fileVideo.originalname;

                    idVideoField.src = document.getElementById("existing-fileVideo-path").value; //data.files.fileVideo.path;//fileImgNameField.value; //data.files.fileImg.path;
                    //alert('idpicField ' + idpicField.id + ' ' + idpicField.src + ' x ' + idpicField.name + ' x ' + fileImgNameField.value);
                    idVideoField.load;
                    idVideoField.onload = () => alert('video loaded.');
                    idVideoField.onerror = () => alert('err. ' + idVideoField.src);
            
                }
                else {
//                    document.getElementById("fileVideo-display").textContent =  ""; //clear if no file
                    fileVideoNameField.value = "";
                    idVideoField.src = "";
                    
                }
                

            }

            async function addData(e) {
	
                e.preventDefault();
                const formData = new FormData();
                
                formData.append("user", userField.value);
                formData.append("name", nameField.value);
                formData.append("login", loginField.value);
                formData.append("password", passwordField.value);
                formData.append("email", emailField.value);
                formData.append("id", idField.value);
                
                //perssonal
                formData.append("firstName", firstNameField.value);
                formData.append("middleName", middleNameField.value);
                formData.append("lastName", lastNameField.value);
                formData.append("suffixName", suffixNameField.value);
                formData.append("age", ageField.value);
                formData.append("gender", genderField.value);
                formData.append("birthDate", birthDateField.value);
                formData.append("personalWebSite", personalWebSiteField.value);

                //contact
                formData.append("phoneNumber", phoneNumberField.value);
                formData.append("homePhoneNumber", homePhoneNumberField.value);
                
                //address
                formData.append("houseNumber", houseNumberField.value);
                formData.append("bldgNumber", bldgNumberField.value);
                formData.append("brgyNumber", brgyNumberField.value);
                formData.append("streetNumber", streetNumberField.value);
                formData.append("streetName", streetNameField.value);
                formData.append("region", regionField.value);
                formData.append("city", cityField.value);
                formData.append("country", countryField.value);
                
                //company detail
                formData.append("profession", professionField.value);
                formData.append("company", companyField.value);
                formData.append("companyPhone", companyPhoneField.value);
                formData.append("companyPlace", companyPlaceField.value);
                formData.append("companyWebSite", companyWebSiteField.value);

                
                formData.append("file", fileField.files[0]);
                formData.append("fileImg", fileImgField.files[0]);
                formData.append("fileVideo", fileVideoField.files[0]);

                createdByField.value = "admin";
                //dateCreatedField.value = `${Date.Now()}`;
                //data creation
                formData.append("createdBy", createdByField.value);
                formData.append("dateCreated", dateCreatedField.value);
                
                try
                {    
                    
                    const res = await fetch(`${BACKEND_URL}/addUser`, {
                        method: 'POST',
  //                      headers: { 'Content-Type': 'application/json' },
                        body: formData //if sending text/data + files
                       
                        //body: JSON.stringify(userData) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                
                    const resultData =  await res.json(); 
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
                    if (resultData.success) {
			document.getElementById("result").textContent = resultData.message; //+   
                                //' data.file.filename ' + data.file.filename +
                                //' data.file.originalfilename ' + data.file.originalname +
                               // ' data.file.path ' + data.file.path ;
                    }			
                    else {
			//idField.value = data.id;
			//alert(data.success || 'no data found.');
                        throw new Error(`Data error: ${data.message} `);
			}
	
		} //try	
                catch (err) {
                    document.getElementById("result").textContent = "Error1: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }
            
            async function saveData(e) {
	
                e.preventDefault();
                const formData = new FormData;
 //alert("formData.append ");
                formData.append("user", userField.value);
                formData.append("name", nameField.value);
                formData.append("login", loginField.value);
                formData.append("password", passwordField.value);
                formData.append("email", emailField.value);
                formData.append("id", idField.value);
                
                //perssonal
                formData.append("firstName", firstNameField.value);
                formData.append("middleName", middleNameField.value);
                formData.append("lastName", lastNameField.value);
                formData.append("suffixName", suffixNameField.value);
                formData.append("age", ageField.value);
                formData.append("gender", genderField.value);
                formData.append("birthDate", birthDateField.value);
                formData.append("personalWebSite", personalWebSiteField.value);

                //contact
                formData.append("phoneNumber", phoneNumberField.value);
                formData.append("homePhoneNumber", homePhoneNumberField.value);
                
                //address
                formData.append("houseNumber", houseNumberField.value);
                formData.append("bldgNumber", bldgNumberField.value);
                formData.append("brgyNumber", brgyNumberField.value);
                formData.append("streetNumber", streetNumberField.value);
                formData.append("streetName", streetNameField.value);
                formData.append("region", regionField.value);
                formData.append("city", cityField.value);
                formData.append("country", countryField.value);
                
                //company detail
                formData.append("profession", professionField.value);
                formData.append("company", companyField.value);
                formData.append("companyPhone", companyPhoneField.value);
                formData.append("companyPlace", companyPlaceField.value);
                formData.append("companyWebSite", companyWebSiteField.value);

        
                formData.append("file", fileField.files[0]);
            
                formData.append("fileImg", fileImgField.files[0]);
                formData.append("fileVideo", fileVideoField.files[0]);
                
                //data creation
                formData.append("createdBy", createdByField.value);
                formData.append("dateCreated", dateCreatedField.value);

                try
                {    
//                    alert("res ");
                    const res = await fetch(`${BACKEND_URL}/saveUser`, {
                        method: 'POST',
  //                      headers: { 'Content-Type': 'application/json' },
                        body: formData //if sending text/data + files
                       
                        //body: JSON.stringify(userData) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                    //alert("fetch(`${BACKEND_URL}/addUser`,  ");              
                    const resultData = await res.json(); 
                    //if (!resultData) throw new Error(`Server error: ${resultData.status}`);	
                                
//                    alert('fetch(resultData.success x ', resultData.success +  ' message: ' 
//                            + resultData.message );
                    if (resultData.success) {
                        if (!(resultData.files.fileImg.filename === null))
                        {
                            idpicField.src = `uploads/${resultData.files.fileImg[0].filename}`;
                            idpicField.load;
                            //idpicField.onload = () => alert('id picture loaded.');
                            idpicField.onerror = () => alert('err. ' + idpicField.src);
//                                + ' ' + resultData.files.fileImg[0].path
//                                + ' ' + resultData.files.fileImg[0].filename
//                                + ' ' + resultData.files.fileImg[0].orginalname);
                        
                        }
                        
                        //fileVideoNameField.value = data.files.fileVideo.originalname;
                        if (!(resultData.files.fileVideo === null)) 
                        {
                            idVideoField.src = `uploads/${resultData.files.fileVideo[0].filename}`; //data.files.fileImg.path;
                            idVideoField.load;
                            idVideoField.onload = () => alert('video loaded.');
                            idVideoField.onerror = () => alert('err. ' + idVideoField.src); //
//                                + ' ' + resultData.files.fileVideo[0].path
//                                + ' ' + resultData.files.fileVideo[0].filename
//                                + ' ' + resultData.files.fileVideo[0].orginalname);
                        }
                    }

            
                    else {
                        throw new Error(`Data error: ${resultData.message} `);
                    }
                    document.getElementById("result").textContent = resultData.message; // +   
//                                ' resultData.file.filename ' + resultData.files.file.filename +
//                                ' resultData.file.originalme ' + resultData.files.file.originalname +
//                               ' data.file.path ' + resultData.files.file.path ;

                    
		} //try	
                catch (err) {
                    document.getElementById("result").textContent = "Error1: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }


        async function deleteData(e) {
			try {
                e.preventDefault();
                //alert(`res${BACKEND_URL}/deleteUser/${idField.value.trim()}`);
                const res = await fetch(`${BACKEND_URL}/deleteUser/${idField.value.trim()}`);		
                /*
                    if (!res.ok) 
                        { alert('!res.ok');
                        throw new Error(`Server error: ${res.status}`);}
                    else
                		{
                */
                const data =  await res.json(); 
					//if (err) throw err; //new Error(`Server error: ${res.status}`);	
                if (data.success) {
					userField.value = '';
					nameField.value = '';
                                        loginField.value = '';
					passwordField.value = '';
					professionField.value = '';
					idField.value = '';
					}
                else {
					userField.value = '';
					nameField.value = '';
                                        loginField.value = '';
					passwordField.value = '';
					professionField.value = '';
					//idField.value = data.id;
					//alert(data.success || 'no data found.');
                    throw new Error(`Data error: ${data.message} `);
					}
	
				//}
                        } //try	
			catch (err) {
                            document.getElementById("result").textContent = "Error: " + err + " " ;
//                          alert('outerror' + "Error: " + err + " ");
				}
            }

            async function handleUpload() {
  				const file = document.getElementById('fileInput').files[0];
  				if (!file) {
                   alert("Please select a file first.");
                   return;
  				}

  				try {
                    const text = await file.text();          // read file content
                    const records = JSON.parse(text);        // parse JSON

					//alert("records  " + records.count);

                    const response = await fetch(`${BACKEND_URL}/save-users`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(records)
                    });

                    const result = await response.json();
                    console.log("Server response:", result);
/*
			alert(result.count 
  ? `Uploaded ${result.count} records successfully`
  : `Error: ${result.error || "Unexpected response"}`);
*/


                    console.log(result);
                    // Render updated data in a table
                    const outputDiv = document.getElementById('output');
                    let html = `<h3>${result.message} ${result.count}</h3>`;
                    html += `<table border=".5" cellpadding="3">
                    	    <tr><th>User</th><th>Name</th><th>Password</th><th>Profession</th><th>ID</th></tr>`;
                    		for (const key in result.data) {
                        		const user = result.data[key];
                        		html += `<tr>
                            		<td>${key}</td>
                            		<td>${user.name}</td>
                            		<td>${user.password}</td>
                                        <td>${user.login}</td>
                                        <td>${user.profession}</td>
                            		<td>${user.id}</td>
                            		</tr>`;
                        		}
                    html += `</table>`;
                    outputDiv.innerHTML = html;
                    alert(`Uploaded ${result.count} records successfully`);
                } catch (err) {
                    console.error("Upload error:", err);
                    alert("Error uploading file: " + err.message);
                }
            }

            async function getUsers() {                        
  			try {
                const response = await fetch(`${BACKEND_URL}/listUsers`, {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' }
    			});

                const result = await response.json();
                console.log("Server response:", result);
				console.log(' result ' + result);
                // Render updated data in a table
                const outputDiv = document.getElementById('outputUsers');
                let html = `<h3>${result.message} ${result.count}</h3>`;
                html += `<table border=".5" cellpadding="3">
                    <tr><th>User</th><th>Name</th><th>Password</th><th>Profession</th><th>ID</th></tr>`;
                    for (const key in result.data) {
                        const user = result.data[key];
                        html += `<tr>
                		 	<td>${key}</td>
                 			<td>${user.name}</td>
                                        <td>${user.login}</td>
                 			<td>${user.password}</td>
                 			<td>${user.profession}</td>
                 			<td>${user.id}</td>
                                    </tr>`;	
                    }
                html += `</table>`;
                outputDiv.innerHTML = html;
				alert(`Retrieved ${result.count} records successfully`);
            } catch (err) {
                console.error("Load error:", err);
                alert("Error reading file: " + err.message);
  			}
		}
            
            
            async function uploadFile(e) {
            //const fileInput = document.querySelector('input[type="file"]');
                e.preventDefault();
		const idUser = idField.value.trim;

                alert("fileInput " + fileField.files[0] + " " + fileField.files[1] + " " + fileField.files[2]);        
                if (!fileField.files[0])  {
                    alert("Please a file first. uploadFile" );
                    return;
                }
                const formData = new FormData();
                formData.append('file', fileField.files[0]);

                
                try {
                    const res = await fetch(`${BACKEND_URL}/uploadFile`, 
			{
                            method: "POST",
                            body: formData
			});
                        const data = await res.json(); // now safe
                        document.getElementById("resultUpload").textContent = data.message +   
                                ' data.file.filename ' + data.file.filename +
                                ' data.file.originalfilename ' + data.file.originalname +
                                ' data.file.path ' + data.file.path ;
		}	
		catch (err) {
			document.getElementById("resultUpload").textContent = "Error: " + err ;
				}
	   		}
                
            async function uploadFileImg(e) {
                e.preventDefault();
		const idUser = idField.value.trim;
            //const fileImgInput = document.querySelector('input[type="file"]');
                
                //const fileImgInput = document.querySelector('input[type="file"]');
//                alert("fileImgInput " + fileImgField.files[0] + " " + fileImgField.files[1] + " " + fileImgField.files[2]);
                
                if (!fileImgField.files[0])  {
                    alert("Please a file first. upload Image");
                    return;
                }
                const formData = new FormData();
                formData.append('fileImg', fileImgField.files[0]);
  //              alert("fileImgInput " + fileImgField.files[0] + " " + fileImgField.files[1] + " " + fileImgField.files[2]);
                
                //alert("fileImgInput.files[0] " + fileImgInput.files[0]);
                
                try {
                    const res = await fetch(`${BACKEND_URL}/uploadFileImg`, 
			{
                            method: "POST",
                            body: formData
			});
                        const data = await res.json(); // now safe
                        document.getElementById("resultUpload").textContent = data.message +   
                                ' data.file.filename ' + data.file.filename +
                                ' data.file.originalfilename ' + data.file.originalname +
                                ' data.file.path ' + data.file.path ;
		}	
		catch (err) {
			document.getElementById("resultUpload").textContent = "Error: " + err ;
				}
	   		}

            async function uploadFileVideo(e) {
                e.preventDefault();
		const idUser = idField.value.trim;
                //const fileVideoInput = document.querySelector('input[type="file"]');

        //const fileVideoInput = document.querySelector('input[type="file"]');
    //            alert("fileVideoInput " + fileVideoField.files[0] + " " + fileVideoField.files[1] + " " + fileVideoField.files[2]);
                if (!fileVideoField.files[0])  {
                    alert("Please a file first. upload Video");
                    return;
                }
                const formData = new FormData();
                //alert("fileVideoInput " + fileVideoInput.files[2]);
                formData.append('fileVideo', fileVideoField.files[0]);
      //          alert("fileVideoInput " + fileVideoField.files[0] + " " + fileVideoField.files[1] + " " + fileVideoField.files[2]);
                
                try {
                    const res = await fetch(`${BACKEND_URL}/uploadFileVideo`, 
			{
                            method: "POST",
                            body: formData
			});
                        const data = await res.json(); // now safe
                        document.getElementById("resultUpload").textContent = data.message +   
                                ' data.file.filename ' + data.file.filename +
                                ' data.file.originalfilename ' + data.file.originalname +
                                ' data.file.path ' + data.file.path ;
		}	
		catch (err) {
			document.getElementById("resultUpload").textContent = "Error: " + err ;
				}
	   		}
    
		/***
			async function setFileName(input) {
  				try {
					if (input.files && input.files[0]) {
						const fileName = input.files[0].name;
					    document.getElementById('fileImgInput').value = fileName;
					}
				}
				catch (err) {
                	console.error("Load error:", err);
					document.getElementById("outputFile").textContent = "Error: " + err + " " ;
                	alert("Error reading file: " + err.message);
  				}
			}
			async function setVideoFileName(input) {
  				try {
					if (input.files && input.files[0]) {
						const fileName = input.files[0].name;
					    document.getElementById('fileImgInput').value = fileName;
					}
				}
				catch (err) {
                	console.error("Load error:", err);
					document.getElementById("outputFile").textContent = "Error: " + err + " " ;
                	alert("Error reading file: " + err.message);
  				}
			}
			async function setSoundFileName(input) {
  				try {
					if (input.files && input.files[0]) {
						const fileName = input.files[0].name;
					    document.getElementById('fileImgInput').value = fileName;
					}
				}
				catch (err) {
                	console.error("Load error:", err);
					document.getElementById("outputFile").textContent = "Error: " + err + " " ;
                	alert("Error reading file: " + err.message);
  				}
			}
		***/	
			

$(function() {
        $('#b_info').on('click', 
		function(){ 
                    document.location.href='http://localhost:3000/';
                    });
        });

$(function() {
        $('#b_danger').on('click', 
		function(){ 
            alert("danger button clicked 3100")
                    document.location.href='http://localhost:3100/';
                    });
        });


function registertoApp() {
    
    const to = document.getElementById('inputEmail').value; //"rolandopmarcos@outlook.com"; // fixed recipient
    window.location.href = 'http:\\localhost:3000';

        }    