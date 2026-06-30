document.addEventListener("click", function(e){

    if(e.target.id==="newProjectBtn"){

        document.getElementById("projectModal").style.display="flex";

    }

    if(e.target.id==="cancelBtn"){

        document.getElementById("projectModal").style.display="none";

    }

    if(e.target.id==="createBtn"){

        const name=document.getElementById("projectName").value.trim();

        if(name===""){

            alert("Please enter a project name.");

            return;

        }

        showToast("✅ "+name+" created successfully!");

        document.getElementById("projectModal").style.display="none";

    }

});