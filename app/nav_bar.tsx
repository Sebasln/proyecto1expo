import { Link } from 'expo-router';
import { StyleSheet, View } from "react-native";

export default function NavBar() {
    return (
        <View style={styles.nav_bar}>
            <Link href="/" style={StyleSheet.flatten([styles.button, styles.link])}>INICIO</Link>
            <Link href="/productos" style={StyleSheet.flatten([styles.button, styles.link])}>PRODUCTOS</Link>
            <Link href="/login" style={StyleSheet.flatten([styles.button, styles.link])}>LOGIN</Link>
            <Link href="/registro" style={StyleSheet.flatten([styles.button, styles.link])}>REGISTRO</Link>
        </View>
    );
}

const styles = StyleSheet.create({
    nav_bar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        padding: 10,
        marginBottom: 10,
    },
    button: {
        color: '#fff',
        textDecorationLine: "underline",
        marginHorizontal: 5,
    },
    link: {
        minWidth: 60,
    },
});
