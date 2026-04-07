import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function HomeHeader() {
    return (
        <View >
            <View style={styles.headerRow}>
                <View style={styles.headerLeft}>
                    <Image source={require('../../assets/card-images/Chuta.png')} style={styles.logo} />
                    <View style={styles.accessoriesContainer}>
                        <Text style={styles.accessories}>Accessories</Text>
                        <Ionicons name="chevron-down" size={18} color="#2a2f3a" />
                    </View>
                </View>

                <View style={styles.headerActions}>
                    <View style={styles.iconButton}>
                        <Ionicons name="search-outline" size={22} color="#2a2f3a" />
                    </View>
                    <View style={styles.iconButton}>
                        <Ionicons name="notifications-outline" size={22} color="#2a2f3a" />
                    </View>
                </View>
            </View>
            <View style={styles.searchContainer}>
                <View style={styles.searchLeftItem}>
                    <Ionicons name='location' size={18} color="#2a2f3a" />
                    <Text>Gulberg Phase 4 , Lahore</Text>
                </View>
                <Ionicons name='chevron-forward' />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: "",
        marginTop: 10
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    logo: {
        height: 46,
        width: 46,
        resizeMode: 'contain',
        marginRight: 10,
        borderRadius: 10,
    },
    accessoriesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#cfd1d5',
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 8,
        // backgroundColor: '#fff',
    },
    accessories: {
        color: '#2a2f3a',
        fontSize: 14,
        fontWeight: '500',
        marginRight: 6,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 12,
    },
    iconButton: {
        height: 42,
        width: 42,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#cfd1d5',
        // backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10,
    },
    searchContainer: {
        borderWidth: 2,
        borderColor: "#cfd1d5",
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 5,
        height: 40,
        marginTop: 20,
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: "space-between"
    },
    searchLeftItem: {
        flexDirection: "row",
        gap: 5
    }

});
