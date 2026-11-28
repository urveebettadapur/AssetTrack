app.controller("assetController", function($scope, $timeout, assetService) {

    // Initialize application variables

    $scope.assets = [];
    $scope.filteredAssets = [];

    $scope.searchText = "";
    $scope.selectedCategory = "";
    $scope.selectedStatus = "";
    $scope.selectedCondition = "";

    $scope.loading = false;
    $scope.saving = false;
    $scope.apiError = "";
    $scope.successMessage = "";

    $scope.showForm = false;
    $scope.isEditing = false;

    $scope.currentAsset = {};

    var messageTimer;

    // Display success messages

    function showSuccessMessage(message) {

        $scope.successMessage = message;

        if (messageTimer) {
            $timeout.cancel(messageTimer);
        }

        messageTimer = $timeout(function() {
            $scope.successMessage = "";
        }, 3000);
    }

    // Generate a unique internal ID

    function getNextId() {

        var maxId = 0;

        angular.forEach($scope.assets, function(asset) {
            if (Number(asset.id) > maxId) {
                maxId = Number(asset.id);
            }
        });

        return maxId + 1;
    }

    // Load inventory data using GET request

    
$scope.loadAssets = function() {

    $scope.loading = true;
    $scope.apiError = "";

    assetService.getAssets()
        .then(function(response) {

            // Load actual asset records from JSON Server
            $scope.assets = response.data;

            // Refresh the inventory table
            $scope.updateFilteredAssets();

        })
        .catch(function(error) {

            $scope.apiError =
                "Unable to load inventory data. Please try again.";

            console.error("GET request failed:", error);

        })
        .finally(function() {

            $scope.loading = false;

        });

};


    // Calculate total quantity of all assets

    $scope.getTotalQuantity = function() {

        var total = 0;

        angular.forEach($scope.assets, function(asset) {
            total += Number(asset.quantity) || 0;
        });

        return total;
    };

    // Calculate quantity based on asset status

    $scope.getStatusQuantity = function(status) {

        var total = 0;

        angular.forEach($scope.assets, function(asset) {

            if (asset.status === status) {
                total += Number(asset.quantity) || 0;
            }

        });

        return total;
    };


$scope.getConditionQuantity = function(condition) {

    var total = 0;

    angular.forEach($scope.assets, function(asset) {

        if (asset.condition === condition) {
            total += Number(asset.quantity) || 0;
        }

    });

    return total;
};


    // Update search and filter results

    // Update search and filter results
$scope.updateFilteredAssets = function() {

    var search = ($scope.searchText || "").toLowerCase();

    $scope.filteredAssets = $scope.assets.filter(function(asset) {

        var matchesSearch =
            asset.name.toLowerCase().includes(search) ||
            asset.assetId.toLowerCase().includes(search);

        var matchesCategory =
            !$scope.selectedCategory ||
            asset.category === $scope.selectedCategory;

        var matchesStatus =
            !$scope.selectedStatus ||
            asset.status === $scope.selectedStatus;

        var matchesCondition =
            !$scope.selectedCondition ||
            asset.condition === $scope.selectedCondition;

        return matchesSearch &&
               matchesCategory &&
               matchesStatus &&
               matchesCondition;

    });

};

    // Automatically update filters when values change

    $scope.$watchGroup(
    ["searchText", "selectedCategory", "selectedStatus", "selectedCondition", "assets"],
    function() {
        $scope.updateFilteredAssets();
    }
);
    // Clear all filters

    $scope.clearFilters = function() {

        $scope.searchText = "";
        $scope.selectedCategory = "";
        $scope.selectedStatus = "";
        $scope.selectedCondition = "";

    };

    // Open the registration form

    $scope.showRegistration = function() {

        $scope.isEditing = false;
        $scope.currentAsset = {
            quantity: 1
        };

        $scope.showForm = true;

        if ($scope.assetForm) {
            $scope.assetForm.$setPristine();
            $scope.assetForm.$setUntouched();
        }

        $timeout(function() {

            var formSection = document.getElementById("registration");

            if (formSection) {
                formSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

        }, 100);

    };

    // Close the registration form

    $scope.cancelForm = function() {

        $scope.showForm = false;
        $scope.isEditing = false;
        $scope.currentAsset = {};

    };

    // Check whether an asset ID already exists

    function isDuplicateAssetId(assetId, currentId) {

        return $scope.assets.some(function(asset) {

            return asset.assetId.toLowerCase() === assetId.toLowerCase() &&
                asset.id !== currentId;

        });

    }

    // Add or update an asset

    
$scope.saveAsset = function() {

    if (!$scope.assetForm ||
        $scope.assetForm.$invalid ||
        $scope.saving) {
        return;
    }

    var asset = angular.copy($scope.currentAsset);

    asset.assetId = asset.assetId.trim();
    asset.name = asset.name.trim();

    if (isDuplicateAssetId(asset.assetId, $scope.isEditing ? asset.id : null)) {

        $scope.apiError = "An asset with this ID already exists.";
        return;

    }

    $scope.apiError = "";
    $scope.saving = true;

    // Update an existing asset using PUT
    if ($scope.isEditing) {

        assetService.updateAsset(asset)
            .then(function(response) {

                var updatedAsset = response.data;

                var index = $scope.assets.findIndex(function(item) {
                    return String(item.id) === String(updatedAsset.id);
                });

                if (index !== -1) {

                    $scope.assets[index] = updatedAsset;
                    $scope.assets = $scope.assets.slice();

                }

                $scope.updateFilteredAssets();

                $scope.cancelForm();

                showSuccessMessage("Asset updated successfully!");

                console.log("PUT request successful:", response.data);

            })
            .catch(function(error) {

                $scope.apiError =
                    "Unable to update the asset. Please try again.";

                console.error("PUT request failed:", error);

            })
            .finally(function() {

                $scope.saving = false;

            });

        return;
    }

    // Create a new asset using POST
    assetService.createAsset(asset)
        .then(function(response) {

            // Use the ID generated by JSON Server
            var savedAsset = response.data;

            $scope.assets.push(savedAsset);

            $scope.assets = $scope.assets.slice();

            $scope.updateFilteredAssets();

            $scope.cancelForm();

            showSuccessMessage("Asset registered successfully!");

            console.log("POST request successful:", response.data);

        })
        .catch(function(error) {

            $scope.apiError =
                "Unable to register the asset through the API. Please try again.";

            console.error("POST request failed:", error);

        })
        .finally(function() {

            $scope.saving = false;

        });

};

    // Edit an existing asset

    $scope.editAsset = function(asset) {

        $scope.isEditing = true;
        $scope.currentAsset = angular.copy(asset);
        $scope.showForm = true;

        $timeout(function() {

            if ($scope.assetForm) {
                $scope.assetForm.$setPristine();
                $scope.assetForm.$setUntouched();
            }

            var formSection = document.getElementById("registration");

            if (formSection) {
                formSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

        }, 100);

    };

    // Delete an asset

    
$scope.deleteAsset = function(id) {

    var confirmed = window.confirm(
        "Are you sure you want to delete this asset?"
    );

    if (!confirmed) {
        return;
    }

    $scope.apiError = "";

    // Send DELETE request to the API
    assetService.deleteAsset(id)
        .then(function() {

            // Remove the asset after successful deletion
            $scope.assets = $scope.assets.filter(function(asset) {
                return String(asset.id) !== String(id);
            });

            $scope.updateFilteredAssets();

            showSuccessMessage("Asset deleted successfully!");

            console.log("DELETE request successful. Asset ID:", id);

        })
        .catch(function(error) {

            $scope.apiError =
                "Unable to delete the asset. Please try again.";

            console.error("DELETE request failed:", error);

        });

};

    // Get CSS class for asset status

    $scope.getStatusClass = function(status) {

        if (status === "Available") {
            return "status-available";
        }

        if (status === "Issued") {
            return "status-issued";
        }

        return "status-maintenance";

    };

    // Get CSS class for asset condition

    $scope.getConditionClass = function(condition) {

        if (condition === "Excellent") {
            return "condition-excellent";
        }

        if (condition === "Good") {
            return "condition-good";
        }

        if (condition === "Fair") {
            return "condition-fair";
        }

        return "condition-damaged";

    };

    // Load inventory when the application starts

    $scope.loadAssets();

});