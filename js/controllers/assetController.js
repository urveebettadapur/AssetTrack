app.controller("assetController", function($scope, $timeout, assetService) {

    // Initialize application variables

    $scope.assets = [];
    $scope.filteredAssets = [];

    $scope.searchText = "";
    $scope.selectedCategory = "";
    $scope.selectedStatus = "";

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

                $scope.assets = response.data.map(function(item, index) {

                    var categories = [
                        "Computers",
                        "Laptops",
                        "Projectors",
                        "Printers",
                        "Other Equipment"
                    ];

                    var statuses = [
                        "Available",
                        "Issued",
                        "Under Maintenance"
                    ];

                    var conditions = [
                        "Excellent",
                        "Good",
                        "Fair"
                    ];

                    return {
                        id: item.id,
                        name: "Institutional " + item.title
                            .split(" ")
                            .slice(0, 2)
                            .join(" ")
                            .replace(/\b\w/g, function(letter) {
                                return letter.toUpperCase();
                            }),

                        assetId: "AST-" + String(item.id).padStart(3, "0"),
                        category: categories[index % categories.length],
                        quantity: (index % 5) + 1,
                        condition: conditions[index % conditions.length],
                        status: statuses[index % statuses.length]
                    };

                });

                $scope.updateFilteredAssets();

            })
            .catch(function(error) {

                $scope.apiError =
                    "Unable to load inventory data. Please check your internet connection and try again.";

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

            return matchesSearch && matchesCategory && matchesStatus;

        });

    };

    // Automatically update filters when values change

    $scope.$watchGroup(
        ["searchText", "selectedCategory", "selectedStatus", "assets"],
        function() {
            $scope.updateFilteredAssets();
        }
    );

    // Clear all filters

    $scope.clearFilters = function() {

        $scope.searchText = "";
        $scope.selectedCategory = "";
        $scope.selectedStatus = "";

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

        if ($scope.assetForm.$invalid || $scope.saving) {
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

        // Update an existing asset

        if ($scope.isEditing) {

            var index = $scope.assets.findIndex(function(item) {
                return item.id === asset.id;
            });

            if (index !== -1) {

                $scope.assets[index] = asset;

                $scope.assets = $scope.assets.slice();

                showSuccessMessage("Asset updated successfully!");

            }

            $scope.cancelForm();
            return;

        }

        // Create a new asset using POST request

        $scope.saving = true;

        assetService.createAsset(asset)
            .then(function(response) {

                asset.id = getNextId();

                $scope.assets.push(asset);

                $scope.assets = $scope.assets.slice();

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

        $scope.assets = $scope.assets.filter(function(asset) {
            return asset.id !== id;
        });

        showSuccessMessage("Asset deleted successfully!");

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