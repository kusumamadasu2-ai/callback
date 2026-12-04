function fillApplication(callback){
    callback("Application Filled Successfully")
}
function uploadDocument(callback){
    callback("Document Uplode")
}
function payFee(callback){
    callback("Payment Successfully")
}
function verifyDetailes(callback){
    callback("Student Details Successfully")
}
function confirmAddmission(callback){
    callback("Student Addmission Confirm")
}
fillApplication((step1) =>{
    console.log(step1)
    payFee((step2)=>{
        console.log(step2)
    uploadDocument((step3) =>{
        console.log(step3)
        verifyDetailes((step4)=>{
            console.log(step4)
            confirmAddmission((step5)=>{
                console.log(step5)


            })


        })
   
    })
})
})
