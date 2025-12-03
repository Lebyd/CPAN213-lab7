/**
 * Cart Screen
 * Shows cart items, totals, clear cart & checkout
 */
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  selectCartTotalAmount,
  selectCartTotalQuantity,
  clearCart
} from "../store/cartSlice";
import CartItem from "../components/CartItem";

const CartScreen = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalAmount = useSelector(selectCartTotalAmount);
  const totalQuantity = useSelector(selectCartTotalQuantity);

  const handleClearCart = () => {
    if (items.length === 0) return;

    Alert.alert(
      "Clear cart",
      "Are you sure you want to remove all items from your cart?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Yes, clear",
          style: "destructive",
          onPress: () => dispatch(clearCart())
        }
      ]
    );
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert("Cart is empty", "Add some products before checking out.");
      return;
    }

    Alert.alert(
      "Checkout",
      `You have purchased ${totalQuantity} item(s) for $${totalAmount.toFixed(
        2
      )}.`,
      [
        {
          text: "OK",
          onPress: () => dispatch(clearCart())
        }
      ]
    );
  };

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySubtitle}>
          Go back to the products screen and add some items.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Cart items list */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CartItem item={item} />}
        contentContainerStyle={styles.listContent}
      />

      {/* Summary bar */}
      <View style={styles.summaryContainer}>
        <View>
          <Text style={styles.summaryLabel}>Total Items</Text>
          <Text style={styles.summaryValue}>{totalQuantity}</Text>
        </View>
        <View>
          <Text style={styles.summaryLabel}>Total Amount</Text>
          <Text style={styles.summaryValue}>
            ${totalAmount.toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.clearButton]}
          onPress={handleClearCart}
        >
          <Text style={styles.clearButtonText}>Clear Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.checkoutButton]}
          onPress={handleCheckout}
        >
          <Text style={styles.checkoutButtonText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ============================================================================
// STYLES
// ============================================================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5"
  },
  listContent: {
    paddingVertical: 8
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    backgroundColor: "#f5f5f5"
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333"
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center"
  },
  summaryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0"
  },
  summaryLabel: {
    fontSize: 12,
    color: "#666"
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333"
  },
  actionsContainer: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0"
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: "center"
  },
  clearButton: {
    backgroundColor: "#e74c3c",
    marginRight: 8
  },
  checkoutButton: {
    backgroundColor: "#2ecc71",
    marginLeft: 8
  },
  clearButtonText: {
    color: "white",
    fontWeight: "600"
  },
  checkoutButtonText: {
    color: "white",
    fontWeight: "600"
  }
});

export default CartScreen;
