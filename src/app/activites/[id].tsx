import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { activites } from "../../data/activites";

export default function DetailActiviteScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const idClean = Array.isArray(id) ? id[0] : id;

  const activite = activites.find((item) => item.id === idClean);

  const handleRetour = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/activites");
    }
  };

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.notFoundTitle}>Activite introuvable</Text>
        <Text style={styles.notFoundDesc}>
          Aucune activite ne correspond a l'identifiant "{idClean ?? "inconnu"}".
        </Text>
        <Pressable style={styles.backBtn} onPress={handleRetour}>
          <Text style={styles.backBtnText}>Retour aux activites</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.meta}>Categorie : {activite.categorie}</Text>
      <Text style={styles.meta}>Lieu : {activite.lieu}</Text>
      <Text style={styles.description}>{activite.description}</Text>

      <View style={styles.statsBox}>
        <Text style={styles.meta}>Capacite : {activite.capacite}</Text>
        <Text style={styles.meta}>Inscrits : {activite.inscrits}</Text>
        <Text style={styles.meta}>
          Places restantes :{" "}
          {activite.placesRestantes === 0
            ? "Complet"
            : `${activite.placesRestantes} places libres`}
        </Text>
      </View>

      <Pressable style={styles.backBtn} onPress={handleRetour}>
        <Text style={styles.backBtnText}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
    backgroundColor: "#F8FAFC",
  },
  titre: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
  },
  meta: {
    fontSize: 15,
    color: "#334155",
    fontWeight: "500",
  },
  description: {
    fontSize: 15,
    color: "#1E293B",
    lineHeight: 22,
    marginVertical: 4,
  },
  statsBox: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 6,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#B91C1C",
  },
  notFoundDesc: {
    fontSize: 15,
    color: "#475569",
    lineHeight: 22,
  },
  backBtn: {
    marginTop: 10,
    backgroundColor: "#1D4ED8",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  backBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
