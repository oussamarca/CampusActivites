import { StyleSheet, Text, View } from "react-native";

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Informations</Text>
      <View style={styles.card}>
        <Text style={styles.line}>
          Etablissement : Faculte des Sciences Appliquees - Ouarzazate (FSA)
        </Text>
        <Text style={styles.line}>Module : IAIL S5</Text>
        <Text style={styles.line}>
          Source des donnees : Donnees locales uniquement (aucune API externe).
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
    backgroundColor: "#F8FAFC",
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 10,
  },
  line: {
    fontSize: 15,
    color: "#1E293B",
    lineHeight: 22,
  },
});
