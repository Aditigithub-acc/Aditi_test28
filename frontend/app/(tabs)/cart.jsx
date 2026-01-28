import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useContext } from "react";
import { CartContext } from "../../src/context/CartContext";

export default function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalPrice,
  } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "white" }}>🛒 Cart is empty</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />

            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.price}>${item.price}</Text>

              <View style={styles.row}>
                <TouchableOpacity onPress={() => decreaseQty(item._id)}>
                  <Text style={styles.qtyBtn}>−</Text>
                </TouchableOpacity>

                <Text style={styles.qty}>{item.quantity}</Text>

                <TouchableOpacity onPress={() => increaseQty(item._id)}>
                  <Text style={styles.qtyBtn}>+</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => removeFromCart(item._id)}
                >
                  <Text style={styles.remove}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.total}>Total: ${totalPrice.toFixed(2)}</Text>
        <TouchableOpacity style={styles.checkout}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  center: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#020617",
    margin: 10,
    borderRadius: 12,
    padding: 10,
  },
  image: { width: 80, height: 80, borderRadius: 10, marginRight: 10 },
  title: { color: "white", fontWeight: "600" },
  price: { color: "#38bdf8", marginTop: 4 },
  row: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  qtyBtn: {
    color: "white",
    fontSize: 20,
    marginHorizontal: 10,
  },
  qty: { color: "white", fontSize: 16 },
  remove: { color: "#f87171", marginLeft: 12 },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#1e293b",
  },
  total: { color: "white", fontSize: 18, fontWeight: "700" },
  checkout: {
    backgroundColor: "#38bdf8",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  checkoutText: {
    fontWeight: "700",
    color: "#020617",
    fontSize: 16,
  },
});
