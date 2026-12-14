import { router, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { CarteActivite } from "../../components/CarteActivite";
import { activites } from "../../data/activites";

function firstParam(val?: string | string[]): string | undefined {
  if (Array.isArray(val)) return val[0];
  return val;
}

export default function ActivitesScreen() {
  const params = useLocalSearchParams<{
    categorie?: string | string[];
    disponibles?: string | string[];
  }>();

  const categorieParam = firstParam(params.categorie);
  const disponiblesParam = firstParam(params.disponibles);

  const listeFiltree = useMemo(() => {
    const catFiltre = categorieParam?.trim().toLowerCase();
    const uniquementDisponibles = disponiblesParam === "1";

    return activites.filter((item) => {
      if (catFiltre && item.categorie.toLowerCase() !== catFiltre) {
        return false;
      }
      if (uniquementDisponibles && item.placesRestantes <= 0) {
        return false;
      }
      return true;
    });
  }, [categorieParam, disponiblesParam]);

  return (
    <View style={styles.container}>
      <FlatList
        data={listeFiltree}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <CarteActivite
            titre={item.titre}
            categorie={item.categorie}
            placesRestantes={item.placesRestantes}
            onPress={() =>
              router.push({
                pathname: "/activites/[id]",
                params: { id: item.id },
              })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Aucune activite ne correspond a ce filtre.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  listContent: {
    padding: 16,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 32,
    fontSize: 15,
    color: "#475569",
    paddingHorizontal: 16,
  },
});
