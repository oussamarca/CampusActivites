import { Pressable, StyleSheet, Text, View } from "react-native";

export interface CarteActiviteProps {
  titre: string;
  categorie: string;
  placesRestantes: number;
  onPress: () => void;
}

export function CarteActivite({
  titre,
  categorie,
  placesRestantes,
  onPress,
}: CarteActiviteProps) {
  const estComplet = placesRestantes <= 0;
  const statutLabel = estComplet
    ? "Complet"
    : `${placesRestantes} ${placesRestantes === 1 ? "place restante" : "places restantes"}`;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.headerRow}>
        <Text style={styles.titre} numberOfLines={2}>
          {titre}
        </Text>
        <Text style={styles.categorie} numberOfLines={1}>
          {categorie}
        </Text>
      </View>
      <Text style={[styles.statut, estComplet ? styles.complet : styles.disponible]}>
        {statutLabel}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    gap: 8,
  },
  cardPressed: {
    opacity: 0.85,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  titre: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
  },
  categorie: {
    maxWidth: "42%",
    fontSize: 12,
    fontWeight: "600",
    color: "#1D4ED8",
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: "hidden",
    textTransform: "capitalize",
  },
  statut: {
    fontSize: 14,
    fontWeight: "600",
  },
  disponible: {
    color: "#15803D",
  },
  complet: {
    color: "#B91C1C",
  },
});
