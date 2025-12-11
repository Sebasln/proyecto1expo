////////////////////////////////////////////////////
//    COMPONENTE INICIAL DE NUESTRA APP          //
//                                              //
/////////////////////////////////////////////////

import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import NavBar from "./nav_bar";

// IMPORTACIÓN DE ASSETS
//import emoji5 from "./assets/images/emoji5.png";

export default function Index() {
  return (
    <View
      /*style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}*/
      style={[styles.container, styles.borderRadius]}
    //style={StyleSheet.flatten([styles.container, styles.borderRadius])}
    >

      <NavBar />

      <LinearGradient // EN DIAGONAL
        style={StyleSheet.flatten([styles.container, styles.borderRadius])}
        colors={['#12FFF7', 'purple']}
        //colors={['#B3FFAB','#12FFF7','purple']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={[styles.h1, { fontSize: 32, fontWeight: 'bold', marginBottom: 10 }]}>LA PASTELERÍA</Text>
        <View style={styles.table}>
          <View>
            <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
              <View style={[styles.td, styles.borderWhite]}>
                <Text style={styles.text}>DONUTS</Text>
              </View>
              <View style={[styles.td, styles.borderWhite]}>
                <Text style={styles.text}>PESTIÑOS</Text>
              </View>
              <View style={[styles.td, styles.borderWhite]}>
                <Text style={styles.text}>MUFFINS</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
              <View style={[styles.td, styles.borderWhite]}>
                <Text style={styles.text}>TARTA</Text>
              </View>
              <View style={[styles.td, styles.borderWhite]}>
                <Text style={styles.text}>BIZCOCHO</Text>
              </View>
              <View style={[styles.td, styles.borderWhite]}>
                <Text style={styles.text}>BROWNIE</Text>
              </View>
            </View>
          </View>
        </View>

        <Text style={styles.textCenter}>
          Desde 1995 creamos los mejores productos de pastelería para nuestros clientes.{'\n'}Y tú, ¿ya los has probado...?      </Text>
      </LinearGradient>
    </View>
  );
}

/**
 * CUIDADO CON OLVIDAR PONER DOS PUNTOS!! text: table:
 */

const styles = StyleSheet.create({
  borderRadius: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  borderWhite: {
    borderStyle: 'solid',
    borderWidth: 2,
    borderColor: '#fff',
  },
  button: {
    color: '#fff',
    textDecorationLine: "underline",
    marginHorizontal: 5,
  },
  link: {
    minWidth: 60,
  },
  nav_bar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    padding: 10,
    marginBottom: 10,
  },
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: '#332c62ff',
    alignItems: 'center',
  },
  h1: {
    color: 'white',
    fontFamily: 'verdana, arial, sans-serif',
  },
  table: {
    backgroundColor: '#dac151ff',
    fontFamily: 'verdana, arial, sans-serif',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    padding: 12,

    // EJECUTAAAAAA ANTES >>> npx expo add expo-linear-gradient
    //borderColor:['red','green','purple'],
  },
  td: { // El selector de tipo no me funciona
    //flex: 1,
    //display: 'block',
    justifyContent: 'center',
    borderStyle: 'solid',
    borderWidth: 2,
    borderRadius: 5,
    //borderColor: '#97801aff',
    color: '#fff',
    padding: 5,
    margin: 10,
  },
  text: {
    padding: 12,
    color: '#fff',
    //float: 
  },
  textCenter: {
    padding: 12,
    color: '#fff',
    textAlign: 'center',
    alignItems: 'center',
    //float: 
  },
  tinyImage: {
    width: 12,
    height: 12,
  },
});