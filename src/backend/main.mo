import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Int "mo:core/Int";
import Storage "blob-storage/Storage";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";

actor {
  // ==================== Auth & Storage ====================
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  include MixinStorage();

  // ==================== Categories ====================
  type Category = {
    name : Text;
    description : Text;
  };

  module Category {
    public func compare(category1 : Category, category2 : Category) : Order.Order {
      Text.compare(category1.name, category2.name);
    };
  };

  let categories = Map.empty<Text, Category>();

  // ==================== Products ====================
  type Product = {
    id : Text;
    name : Text;
    description : Text;
    pricePaisa : Nat;
    category : Text;
    image : ?ExternalBlob;
    available : Bool;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      switch (Text.compare(product1.category, product2.category)) {
        case (#equal) { Text.compare(product1.name, product2.name) };
        case (order) { order };
      };
    };

    public func compareByName(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.name, product2.name);
    };
  };

  let products = Map.empty<Text, Product>();

  // ==================== Orders ====================
  type OrderItem = {
    productId : Text;
    name : Text;
    pricePaisa : Nat;
    quantity : Nat;
  };

  type DeliveryType = {
    #delivery;
    #pickup;
  };

  type PaymentMethod = {
    #cod;
  };

  type OrderStatus = {
    #pending;
    #preparing;
    #outForDelivery;
    #delivered;
    #cancelled;
  };

  module OrderStatus {
    public func compare(status1 : OrderStatus, status2 : OrderStatus) : Order.Order {
      let val1 = toNat(status1);
      let val2 = toNat(status2);
      Nat.compare(val1, val2);
    };

    public func toNat(status : OrderStatus) : Nat {
      switch (status) {
        case (#pending) { 0 };
        case (#preparing) { 1 };
        case (#outForDelivery) { 2 };
        case (#delivered) { 3 };
        case (#cancelled) { 4 };
      };
    };
  };

  type ShopOrder = {
    id : Nat;
    customerName : Text;
    phone : Text;
    address : Text;
    deliveryType : DeliveryType;
    paymentMethod : PaymentMethod;
    items : [OrderItem];
    status : OrderStatus;
    createdAt : Int;
  };

  module ShopOrder {
    public func compareByStatusTime(order1 : ShopOrder, order2 : ShopOrder) : Order.Order {
      switch (OrderStatus.compare(order1.status, order2.status)) {
        case (#equal) { Int.compare(order2.createdAt, order1.createdAt) };
        case (order) { order };
      };
    };

    public func compareById(order1 : ShopOrder, order2 : ShopOrder) : Order.Order {
      Nat.compare(order1.id, order2.id);
    };
  };

  let orders = Map.empty<Nat, ShopOrder>();
  var nextOrderId = 1001;

  // ==================== Category Management ====================
  public query func getAllCategories() : async [Category] {
    categories.values().toArray().sort();
  };

  public shared ({ caller }) func addCategory(name : Text, description : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add categories");
    };
    if (categories.containsKey(name)) { Runtime.trap("Category already exists") };
    let category : Category = { name; description };
    categories.add(name, category);
  };

  public shared ({ caller }) func updateCategory(name : Text, description : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update categories");
    };
    if (not categories.containsKey(name)) { Runtime.trap("Category does not exist") };
    let category : Category = { name; description };
    categories.add(name, category);
  };

  public shared ({ caller }) func deleteCategory(name : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete categories");
    };
    if (not categories.containsKey(name)) { Runtime.trap("Category does not exist") };
    categories.remove(name);
  };

  // ==================== Product Management ====================
  public query func getProduct(id : Text) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query func getAllProducts() : async [Product] {
    products.values().toArray().filter(func(p) { p.available }).sort(Product.compareByName);
  };

  public query func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().sort(Product.compareByName).filter(func(p) { p.category == category and p.available });
  };

  public shared ({ caller }) func addProduct(product : Product) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add products");
    };
    if (products.containsKey(product.id)) { Runtime.trap("Product already exists") };
    products.add(product.id, product);
  };

  public shared ({ caller }) func updateProduct(product : Product) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    if (not products.containsKey(product.id)) { Runtime.trap("Product does not exist") };
    products.add(product.id, product);
  };

  public shared ({ caller }) func deleteProduct(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    if (not products.containsKey(id)) { Runtime.trap("Product does not exist") };
    products.remove(id);
  };

  // ==================== Order Management ====================
  public shared ({ caller }) func createOrder(
    customerName : Text,
    phone : Text,
    address : Text,
    deliveryType : DeliveryType,
    paymentMethod : PaymentMethod,
    items : [OrderItem],
  ) : async Nat {
    if (items.size() == 0) {
      Runtime.trap("Order must contain at least one item");
    };

    let orderId = nextOrderId;
    nextOrderId += 1;

    let order : ShopOrder = {
      id = orderId;
      customerName;
      phone;
      address;
      deliveryType;
      paymentMethod;
      items;
      status = #pending;
      createdAt = Int.abs(Time.now());
    };

    orders.add(orderId, order);
    orderId;
  };

  public shared ({ caller }) func updateOrderStatus(orderId : Nat, status : OrderStatus) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        let updatedOrder : ShopOrder = {
          order with status
        };
        orders.add(orderId, updatedOrder);
      };
    };
  };

  public query ({ caller }) func getOrder(orderId : Nat) : async ShopOrder {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view orders");
    };
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) { order };
    };
  };

  public query ({ caller }) func getAllOrders() : async [ShopOrder] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    orders.values().toArray().sort(ShopOrder.compareByStatusTime);
  };

  public query ({ caller }) func getOrdersByStatus(status : OrderStatus) : async [ShopOrder] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view orders by status");
    };
    orders.values().toArray().sort(ShopOrder.compareById).filter(func(o) { o.status == status });
  };

  public shared ({ caller }) func cancelOrder(orderId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can cancel orders");
    };
    switch (orders.get(orderId)) {
      case (null) { Runtime.trap("Order not found") };
      case (?order) {
        if (order.status == #delivered or order.status == #cancelled) {
          Runtime.trap("Order cannot be cancelled at this stage");
        };

        let updatedOrder : ShopOrder = {
          order with status = #cancelled
        };
        orders.add(orderId, updatedOrder);
      };
    };
  };

  // ==================== Seed Data ====================
  public shared ({ caller }) func seedCategories() : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can seed data");
    };
    categories.clear();

    let defaultCategories = [
      { name = "Lassi"; description = "Traditional Indian yogurt-based drink" },
      { name = "Mithai"; description = "Indian sweets and desserts" },
      { name = "Snacks"; description = "Savoury Indian snacks and treats" },
    ];

    for (category in defaultCategories.values()) {
      categories.add(category.name, category);
    };
  };
};
