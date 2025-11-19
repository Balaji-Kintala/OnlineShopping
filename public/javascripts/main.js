let loginModal;
var loadSelectedPage = (type) => {
    var templateUrl = '';
    window.location.hash = type;
    switch (type) {
        case 'main':
            templateUrl = '/templates/mainpage.htm';
            break;
        case 'footer':
            templateUrl = '/templates/footer.htm';
            break;
        case 'header':
            templateUrl = '/templates/header.htm';
            break;
        case 'productsPage':
            templateUrl = '/templates/productDetailsPage.htm';
            break;
    }
    axios.get(templateUrl).then((response) => {
        if (type == 'footer') {
            $('footer').html(response.data);
        } else if ( type == 'header'){
            $('header').html(response.data);
        } else if ( type == 'productsPage' ) {
            $('main').html(response.data);
            getProductDetails();
        } else {
            $('main').html(response.data);
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    loadSelectedPage('header');
    loadSelectedPage('footer');
    loadSelectedPage('main'); // Changed later
    axios.get('/get/sessionInfo').then((response) => {
        if (response.data.session?.isUserLoggedIn) {                    
            $("#logoutBtnContainer").show();
            $("#loginBtnContainer").hide();
            loadSelectedPage('productsPage');
            showAccountIdInHeader(response.data.session.accountId);
        }           
    }); 

    loginModal = new bootstrap.Modal(document.getElementById('loginModal'), {});
    var loginModelEvent = document.getElementById('loginModal');
    loginModelEvent.addEventListener('show.bs.modal', event => {
        var userCredentials = localStorage.getItem("userCredentials");  
        if (userCredentials) {
            console.log("User credentials been filled in the pupopu")
            userCredentials = JSON.parse(userCredentials);
            $("#userId").val( userCredentials.accountId );
            $("#accountPassword").val( userCredentials.accountPassword );
            $("#rememberCheck").prop("checked", true);  
        }
    });
});
var generate = () => {                          
    var btn = document.getElementById("click");   
    var size = 5 ;
    generateCaptcha(size); 
    btn.disabled=true;
}

function passwordDisplay() {
    let pwd = document.querySelector("#accountPassword");
    let locked = document.querySelector("#locked");
    let opened = document.querySelector("#opened");

    if (pwd.type === "password") {
        pwd.type = "text";       
        locked.style.display = "none";  
        opened.style.display = "inline";
    } else
    {
        pwd.type = "password";   
        locked.style.display = "inline"; 
        opened.style.display = "none";   
    }
}

var signoutUser = () => {
    axios.get('/signout/session').then((response) => {
        console.log(response.data); 
        alert("You have been logged out successfully.");            
        location.reload();
    });
}

var showAccountIdInHeader = (accountId) => {
    $("#userAccountId").text("Welcome, " + accountId);
}

// returns cart array
function readCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

// save cart array
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

// incrementally add product (if same id -> increase qty)
function addToCart(productId) {
  axios.get('/get/productDetails', {
    params: { id: productId },
    headers: { "Authorization": `Bearer ${sessionStorage.getItem('user_access_token')}` }
  }).then(response => {
    const product = response.data[0];
    if (!product) {
      showToast('Product not found', 'error');
      return;
    }

    let cart = readCart();
    const idx = cart.findIndex(p => p.id === product.id);

    if (idx > -1) {
      cart[idx].qty = (cart[idx].qty || 1) + 1;
    } else {
      product.qty = 1;
      cart.push(product);
    }

    saveCart(cart);
    showToast('Added to cart', 'success');
  }).catch(err => {
    console.error(err);
    showToast('Error adding to cart', 'error');
  });
}

// update cart count
function updateCartCount() {
  const cart = readCart();
  const totalQty = cart.reduce((s, p) => s + (p.qty || 1), 0);

  const badge = document.getElementById('cartCountBadge');
  if (badge) {
    badge.textContent = totalQty;
    badge.style.display = totalQty ? 'inline-block' : 'none';
  }
}

function viewMore(productId) {
    localStorage.setItem("selectedProductId", productId);
    window.location.href = "productView.html";
}
