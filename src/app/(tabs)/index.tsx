import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { activites } from "../../data/activites";

export default function AccueilScreen() {
  const totalActivites = activites.length;
  const activitesCompletes = activites.filter(
    (a) => a.placesRestantes === 0,
  ).length;
  const placesRestantesTotal = activites.reduce(
    (somme, a) => somme + a.placesRestantes,
    0,
  );

  return (
    <View style={styles.container}>
      <Text style={styles.appTitle}>CampusActivites</Text>

      <View style={styles.statsCard}>
        <Text style={styles.statLine}>
          Nombre d'activites : {totalActivites}
        </Text>
        <Text style={styles.statLine}>
          Activites completes : {activitesCompletes}
        </Text>
        <Text style={styles.statLine}>
          Places restantes totales : {placesRestantesTotal}
        </Text>
      </View>

      <View style={styles.actions}>
        <Link href="/activites" asChild>
          <Pressable style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Toutes les activites</Text>
          </Pressable>
        </Link>

        <Link
          href={{
            pathname: "/activites",
            params: { categorie: "atelier", disponibles: "1" },
          }}
          asChild
        >
          <Pressable style={styles.secondaryBtn}>
            <Text style={styles.secondaryBtnText}>Ateliers disponibles</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 18,
    backgroundColor: "#F8FAFC",
  },
  appTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
  },
  statsCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 8,
  },
  statLine: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E293B",
  },
  actions: {
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: "#155dcf",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  secondaryBtn: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1D4ED8",
  },
  secondaryBtnText: {
    color: "#1D4ED8",
    fontSize: 15,
    fontWeight: "700",
  },
});
