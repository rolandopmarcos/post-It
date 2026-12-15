    	   //replace eoth your render backend url 
           //const BACKEND_URL = "http://localhost:3100";192.168.1.1
            //const BACKEND_URL = "";
            const BACKEND_URL_USER = "https://use-theapp.onrender.com"; //http://192.168.1.148:3001";
            
//          const BACKEND_URL = "https://your-backend-name.onrender.com";
            const loginField = document.getElementById("login");
            const passwordField = document.getElementById("password");
            //const emailField = document.getElementById("email");
            const appField = document.getElementById("userApp");
            //const typeField = document.getElementById("userType");
            
            const urlParams = new URLSearchParams(window.location.search);
            
                const origin = window.location.origin;
                // Hostname (domain/IP) → "localhost" or "example.com"
                const hostname = window.location.hostname;
                // Port → "3000" (string); empty string if using default 80/443
                const port = window.location.port;
                // Host = hostname + port (includes colon if port is present)
                const host = window.location.host;
                // Protocol → "http:" or "https:"
                const protocol = window.location.protocol;
                //const src_port = src_port_passed;
                const port_post = 3003;

           
          //  alert("values ", appField.value, loginField.value, passwordField.value);
            
            async function validateLogin(e) {
                if (e !== 'view') {
                  //  alert('e ' + e);
        	        e.preventDefault();
                    
                }
               
                    //alert(appField.value);
             //   const formData = new FormData();
             //   formData.append("userApp", appField.value);
              //  //formData.append("userType", typeField.value);
                
            //    formData.append("password", passwordField.value);
            //    formData.append("login", loginField.value);
                //validateLogin(
                
                try
                {    
                    userApp = appField.value;
                    password = passwordField.value;
                    login = loginField.value;
      //              alert(`${BACKEND_URL_USER}/validlogin`);
                    const res = await fetch(`${BACKEND_URL_USER}/validlogin`, {
                        method: 'POST',
                        //body: formData //if sending text/data + files
			headers: {"Content-Type": "application/json"}, 
			body: JSON.stringify({userApp: userApp, password: password, login: login}) 
                        
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
          //  alert(" resultData" );
                    const resultData = await res.json();
//                    alert(" resultData.success" ); //  resultData.success);
  //                  alert(resultData.success);
                    if (resultData.success) {
    //                    alert(" resultData.message ");
                        document.getElementById("result").textContent = resultData.message;
                      //  alert(resultData.message);  
                        
//                        sessionStorage.setItem("PASS_USERDATA", JSON.stringify(resultData.userData));
//                        alert("PASS_USERDATA " + sessionStorage.getItem("PASS_USERDATA"));
                        userJSON = encodeURIComponent(JSON.stringify(resultData.userData));
                        //console.log(`userJSON ${userJSON}`);
                        
                        //window.location.href = "http://localhost:3300/index.html";
//matchLoginPwd hi: {
//  user: 'user6',
//  name: 'Dani',
//  login: 'rolandopmarcos@gmail.com',
//  password: 'pass',
//  id: '6', //userid
//  userApp: undefined,
//  userType: undefined,
//  email: 'rolandopmarcos@gmail.com',
//  firstName: 'Danilo',
//  middleName: 'portugal',
//  lastName: 'marcos'
//}                        
 alert(`port 1 ${port}`);
                        if (e !== 'view') {
                            //alert('resultData.userData.buserApp ' + resultData.userData.userApp);
                            //alert(`port 1 ${port}`);
                            if (resultData.userData.userApp === 'PostItApp') 
//                                window.location.href=`http://192.168.1.148:3300/index.html?userData=${userJSON}&src_port=${port}`; //PostItApp
                                window.location.href=`https://postitapp-76uq.onrender.com/index.html?userData=${userJSON}&src_port=${port_post}`; //PostItApp
                            else if (resultData.userData.userApp === 'UseTheApp')
//                                window.location.href=`http://192.168.1.148:3100/index.html`; //UseTheApp
                                window.location.href=`http://192.168.1.148:3100/index.html`; //UseTheApp
                            else if (resultData.userData.userApp === 'ThePageBookApp')
                                window.location.href=`http://192.168.1.148:3100/frontend/index.html`; //ThePageBook
                            else if (resultData.userData.userApp === 'PersonApp')
                                window.location.href=`http://192.168.1.148:3200/index.html?userData=${userJSON}`; //ThePageBook
                        
                        
                     //   alert('document.location.href ' + document.location.href);
                        //alert(document.location.href);
                    
                        }
                         else {
                            // alert(`http://localhost:3100/frontend/viewMyAccount.html?userData=${userJSON}&src_port=${port}`);
                            document.location.href=`https://usetheapp.onrender.com/frontend/viewMyAccount.html?userData=${userJSON}&src_port=${port_post}`; //`frontend/viewMyAccount.html?userData=${userJSON}`; 
                            //   return;
                        }

                    }
                    else {
                        document.getElementById("result").textContent = resultData.message;
                        

//                        throw new Error(`Data error: ${resultData.message} `);
                    }
                     
                    
                    
		} //try	
                catch (err) {
                    document.getElementById("result").textContent = "Error: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }
			

$(function() {
        $('#b_info').on('click', 
		function(){ 
                 //   alert('frontend/findUser.html');
//                    document.location.href='frontend/findUser.html';
                    var event = 'view';
                    validateLogin(event);

//                    document.location.href='http://localhost:3100/viewMyAccount.html?userData=${userJSON}'; //'http://localhost:3100/viewMyAccount.html';
//                    document.location.href='http://localhost:3100/findUser.html';
                    
                    });
        });


$(function() {
        $('#b_primary').on('click', 
		function(){ 
//            alert('button clicked 3100');
                    document.location.href=`https://usetheapp.onrender.com/createNewAccount.html?&src_port=${port_post}`;
                    });
        });


function registertoApp() {
    
    const to = document.getElementById('inputEmail').value; //"rolandopmarcos@outlook.com"; // fixed recipient
    window.location.href = 'http:\\192.168.1.148:3000';

        }    