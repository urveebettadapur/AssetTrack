app.service("assetService", function($http) {

    var apiUrl = "http://localhost:3000/assets";

    // Fetch all assets
    this.getAssets = function() {
        return $http.get(apiUrl);
    };

    // Register a new asset
    this.createAsset = function(asset) {
        return $http.post(apiUrl, asset);
    };

    // Update an existing asset
    this.updateAsset = function(asset) {
        return $http.put(
            apiUrl + "/" + encodeURIComponent(asset.id),
            asset
        );
    };

    // Delete an asset
    this.deleteAsset = function(id) {
        return $http.delete(
            apiUrl + "/" + encodeURIComponent(id)
        );
    };

});