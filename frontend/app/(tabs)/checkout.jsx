import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useContext, useState } from "react";
import { CartContext } from "../../src/context/CartContext";
import { AuthContext } from "../../src/context/AuthContext";
import { createOrderApi } from "../../src/api/order";
import { router } from "expo-router";

export default function Checkout() {
  const { cart, totalPrice } = useContext(CartContext);
  const { user, TOKEN } = useContext(AuthContext);

  const [address, setAddress] = useState({
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  const handleOrder = async () => {
    try {
      const orderData = {
        products: cart.map((i) => ({
          productId: i._id || i.id,
          quantity: i.quantity,
        })),
        shippingAddress: address,
        paymentMethod: "card",
      };

      await createOrderApi(orderData, TOKEN);
      alert("Order placed successfully!");
      router.push("/(tabs)/orders");
    } catch (e) {
      alert("Order failed");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Checkout</Text>

      {["address", "city", "state", "postalCode", "country"].map((f) => (
        <TextInput
          key={f}
          placeholder={f}
          placeholderTextColor="#94a3b8"
          style={styles.input}
          onChangeText={(v) => setAddress({ ...address, [f]: v })}
        />
      ))}

      <Text style={styles.total}>Total: ${totalPrice.toFixed(2)}</Text>

      <TouchableOpacity style={styles.btn} onPress={handleOrder}>
        <Text style={styles.btnText}>Place Order</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a", padding: 16 },
  heading: { color: "white", fontSize: 22, fontWeight: "700", marginBottom: 14 },
  input: {
    backgroundColor: "#020617",
    borderRadius: 10,
    padding: 12,
    color: "white",
    borderWidth: 1,
    borderColor: "#1e293b",
    marginBottom: 10,
  },
  total: { color: "white", fontSize: 18, marginTop: 12 },
  btn: {
    backgroundColor: "#38bdf8",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  btnText: { fontWeight: "700", color: "#020617", fontSize: 16 },
});
