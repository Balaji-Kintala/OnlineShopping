

var addStarRating = (rating, container) => {
    var mainDiv = document.createElement('div');
    mainDiv.className = 'rating_container';
    var fullStarsCount = halfStarsCount = emptyStarsCount = 0;
    fullStarsCount = parseInt(rating);
    if (rating % 1 !== 0) {
        halfStarsCount = 1;
    }   
    emptyStarsCount = 5 - (fullStarsCount + halfStarsCount);
    for (var i = 0 ; i < fullStarsCount; i++) {
        var divTag = document.createElement('div');
        divTag.className = 'fullStar';
        // divTag.setAttribute('class', 'fullStar');
        mainDiv.append(divTag);
    }
    if (halfStarsCount > 0) {
        var divTag = document.createElement('div');
        divTag.className = 'halfStar';
        // divTag.setAttribute('class', 'halfStar');
        mainDiv.append(divTag);
    }
    for (var i = 0 ; i < emptyStarsCount; i++) {
        var divTag = document.createElement('div');
        divTag.className = 'emptyStar';
        mainDiv.append(divTag);
    }


    document.querySelector(container).appendChild(mainDiv);

}