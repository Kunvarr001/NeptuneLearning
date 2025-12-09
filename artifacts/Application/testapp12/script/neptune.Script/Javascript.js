function updateEmployeeDetails() {

    let final_data = {};

    final_data.id = modelSimpleForm.getData().id;
    
    final_data.empid = inSimpleFormempid.getValue();
    final_data.empname = inSimpleFormempname.getValue();
    final_data.age = inSimpleFormage.getValue();
    final_data.salary = inSimpleFormsalary.getValue();

    var options = {

        data: final_data
    };

    apiRestAPIUpdateEmp(options);

}


function deleteEmployeeDetails() {
    let idValue = modelSimpleForm.getData().id;
    apiRestAPIDeleteEmp({
        parameters: {
            where: JSON.stringify ({"id" : `${idValue}` })
        }
    });
}


function addEmp(){

    let finalData = {};

    finalData.id = modelSimpleForm1.getData().id;
 
    finalData.empid = inSimpleForm1empid.getValue();
    finalData.empname = inSimpleForm1empname.getValue();
    finalData.age = inSimpleForm1age.getValue();
    finalData.salary = inSimpleForm1salary.getValue();

    
 
    var options = {

        data: finalData

    };

    apiRestAPIPost(options);

}
 
