app.service("assetService", function($http) {

    var apiUrl = "https://jsonplaceholder.typicode.com/posts";

    // GET request: Fetch inventory data
    this.getAssets = function() {
        return $http.get(apiUrl + "?_limit=8");
    };

    // POST request: Create a new asset
    this.createAsset = function(asset) {

        var requestData = {
            title: asset.name,
            body: JSON.stringify({
                assetId: asset.assetId,
                category: asset.category,
                quantity: asset.quantity,
                condition: asset.condition,
                status: asset.status
            }),
            userId: 1
        };

        return $http.post(apiUrl, requestData);
    };

});