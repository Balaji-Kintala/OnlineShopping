var productImagePath;
var getNewProductData = () => {
    var productDetails = {
        rating: {rate: 0}
    };
    productDetails.title = $("#title").val();
    productDetails.price = parseInt($("#price").val());
    productDetails.description = $("#description").val();
    productDetails.category = $("#category").val();
    productDetails.rating.rate = $("#rating").val();
    // productDetails.image = $("#image").val();
    productDetails.image = productImagePath;

    axios.post('/add/new/product', productDetails).then((result) => {
        resetData();    
        $("#successBlock").show(1000);
    }).catch((err) => {
        
    });    
    console.log(productDetails);
}

var resetData =  () => {
    $("#title").val('');
    $("#price").val('');
    $("#description").val('');
    $("#category").val('');
    $("#rating").val('');
    $("#image").val(''); 
}

var uploadProductImage = () => {

    let uploadfile = $("input[name=prodImage]")[0].files[0]; // file from input

    let formData = new FormData();
    formData.append("prodImage", uploadfile);
    axios.post('/upload/resource', formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        }
    }).then((response) => {
         //handle success
         console.log(response);
         if (response.data.msg == 'success') {
            $("#imgstatus").html("Uploaded succesfly");
            productImagePath = response.data.file_path;
         }
    }).catch((error) => {
        // handle error
    })
}