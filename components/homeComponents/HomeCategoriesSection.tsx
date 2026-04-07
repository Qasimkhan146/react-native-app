import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CategorySection() {
    const router = useRouter();

    return (
        <View style={styles.categoryContainer}>
            <View style={styles.titleBar}>
                <Text>Category</Text>
                <Pressable style={styles.button} onPress={() => router.push("/listings")}>
                    <Text style={styles.buttonText}>See more</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    categoryContainer: {
        flex: 1,
        flexDirection: "column",
        justifyContent: "space-between",
    },
    titleBar: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between"
    },
    seeMore: {
        color: "blue",
        textDecorationLine: "underline"
    },
    button: {
        alignSelf: "flex-start",
    },
    buttonText: {
        fontWeight: "600",
        color: "blue",
        textDecorationLine: "underline"
    },
})