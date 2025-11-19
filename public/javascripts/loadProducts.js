
var singleProductTmplt;

function formatPrice(amount, currency = 'USD', locale = 'en-US') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

function setPriceRange() {
  $("#priceRangeValue").html($("#priceRange").val());
}

var getProductDetails = (filterObj = {}) => {
  $("#productDetailsContainer").html('');
  singleProductTmplt = Handlebars.compile($("#singleProductTmplt").html());

  const token = sessionStorage.getItem('user_access_token') || '';
  const axiosConfig = { params: filterObj };
  if (token) axiosConfig.headers = { "Authorization": `Bearer ${token}` };

  axios.get('/get/productDetails', axiosConfig)
    .then((response) => {
      const data = response && response.data ? response.data : [];

      if (!Array.isArray(data) || data.length === 0) {
        $("#productDetailsContainer").html('<div class="p-4">No products found.</div>');
        return;
      }

      data.forEach((product, index) => {
        product.index = index;
        var title = product.title || '';
        var desc = product.description || '';
        product.price = formatPrice(product.price || 0, 'INR', 'en-IN');
        product.title = title.length > 50 ? title.substring(0, 50) + '...' : title;
        product.description = desc.length > 180 ? desc.substring(0, 180) + '...' : desc;

        $("#productDetailsContainer").append(singleProductTmplt(product));

        var container = '#rating_c_' + index;
        if ($(container).length && product.rating && product.rating.rate !== undefined) {
          addStarRating(product.rating.rate, container);
        }
      });
    })
    .catch((error) => {
      console.error('Error fetching products:', error);
      $("#productDetailsContainer").html('<div class="p-4 text-danger">Error loading products.</div>');
      if (typeof showToast === 'function') showToast('Error while loading products', 'error');
    });
};

function applyFilter() {
  const selectedCategories = [];
  $(".category input[type='checkbox']:checked").each(function () {
    const raw = $(this).val() || '';
    selectedCategories.push(raw.toLowerCase().trim());
  });

  const priceRangeRaw = $("#priceRange").val();
  const priceRange = priceRangeRaw ? parseInt(priceRangeRaw, 10) : 0;

  const filterObj = {};
  if (selectedCategories.length) filterObj.selectedCategories = selectedCategories;
  if (priceRange > 0) filterObj.priceRange = priceRange;

  getProductDetails(filterObj);
}

$(document).ready(function () {
  setPriceRange();
  $("#priceRange").on('input change', setPriceRange);
  getProductDetails();
  $(".filters button").off('click').on('click', applyFilter);
});

function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    axios.get('/get/productDetails', {
        params: { id: productId },
        headers: { "Authorization": `Bearer ${sessionStorage.getItem('user_access_token')}` }
    }).then(response => {
        let product = response.data[0];
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));

        showToast("Added to cart", "success");
    }).catch(err => {
        console.log(err);
        showToast("Error adding to cart", "error");
    });
}

function viewMore(productId) {
    window.location.href = `/productDetails?id=${productId}`;
}
