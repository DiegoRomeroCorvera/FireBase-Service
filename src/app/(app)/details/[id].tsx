import { router, useLocalSearchParams } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { db } from "../../../../firebaseConfig";
import type { Incident } from "../../../../services/incidentService";

export default function IncidentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [incident, setIncident] = useState<Incident | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getDoc(doc(db, "incidents", id))
      .then((snap) => {
        if (snap.exists()) setIncident(snap.data() as Incident);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#38bdf8" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>{"< Back"}</Text>
      </Pressable>

      {incident ? (
        <>
          <Text style={styles.title}>{incident.title}</Text>
          <Text style={styles.label}>Severity</Text>
          <Text style={styles.value}>{incident.severity}</Text>
          <Text style={styles.label}>Category</Text>
          <Text style={styles.value}>{incident.category}</Text>
          <Text style={styles.label}>Location</Text>
          <Text style={styles.value}>{incident.location}</Text>
          <Text style={styles.label}>Description</Text>
          <Text style={styles.value}>{incident.description}</Text>
          <Text style={styles.label}>Reported by</Text>
          <Text style={styles.value}>{incident.inspectorEmail}</Text>
        </>
      ) : (
        <Text style={styles.value}>Incident not found.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0b0f19", padding: 16 },
  center: { justifyContent: "center", alignItems: "center" },
  back: { color: "#38bdf8", marginTop: 40, marginBottom: 16, fontWeight: "bold" },
  title: { fontSize: 20, fontWeight: "bold", color: "#38bdf8" },
  label: {
    color: "#cbd5e1",
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 14,
    marginBottom: 4,
  },
  value: { color: "#fff", fontSize: 14 },
});
