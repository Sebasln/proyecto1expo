//////////////////////////////////////////////////////////
//    VAMOS A EVOLUCIONAR EL CÓDIGO ANTERIOR PARA      //
//    AÑADIR IMÁGENES A LA APP                        //
///////////////////////////////////////////////////////

import { Image } from 'expo-image';
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, Text, View } from "react-native";
import NavBar from "./nav_bar";

// IMPORTACIÓN DE ASSETS
const PLACEHOLDER_IMG_DONUT = require("../assets/images/donut.png");
const PLACEHOLDER_IMG_BROWNIE = require("../assets/images/chocolate-brownie.png");
const PLACEHOLDER_IMG_MUFFIN = require("../assets/images/blueberry-muffin.png");

export default function Index() {
  return (
    <View
      /*style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}*/
      style={[styles.container, styles.borderRadius]}
    >
      <NavBar />

      <LinearGradient // EN DIAGONAL
        style={StyleSheet.flatten([styles.container, styles.borderRadius])}
        colors={['#12FFF7', 'purple']}
        //colors={['#B3FFAB','#12FFF7','purple']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.h1}>LA PASTELERÍA</Text>
        <View style={styles.table}>
          <View>
            <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
              <View style={[styles.td, styles.borderWhite, styles.borderRadius]}>
                <Text style={styles.text}>DONUTS</Text>
              </View>
              <View style={[styles.td, styles.borderWhite, styles.borderRadius]}>
                <Text style={styles.text}>PESTIÑOS</Text>
              </View>
              <View style={[styles.td, styles.borderWhite, styles.borderRadius]}>
                <Text style={styles.text}>MUFFINS</Text><Pressable />
              </View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
              <View style={[styles.td, styles.borderWhite, styles.borderRadius]}><Text style={styles.text}>TARTA</Text></View>
              <View style={[styles.td, styles.borderWhite, styles.borderRadius]}><Text style={styles.text}>BIZCOCHO</Text></View>
              <View style={[styles.td, styles.borderWhite, styles.borderRadius]}><Text style={styles.text}>BROWNIE</Text></View>
            </View>
          </View>
        </View>

        <Text style={styles.text}>
          Desde 1995 creamos los mejores productos de pastelería para nuestros clientes. Y tú, ¿ya los has probado...?
        </Text>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Image source={PLACEHOLDER_IMG_DONUT} style={styles.image} />
          <Image source={PLACEHOLDER_IMG_BROWNIE} style={styles.image} />
          <Image source={PLACEHOLDER_IMG_MUFFIN} style={styles.image} />
        </View>
      </LinearGradient>
    </View>
  );
}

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
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: '#332c62ff',
    alignItems: 'center',
  },
  text: {
    //padding: 12,
    color: '#fff',
  },
  h1: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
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
    marginBottom: 20,
  },
  td: {
    justifyContent: 'center',
    alignItems: 'center',
    borderStyle: 'solid',
    //borderWidth: 2,
    //borderRadius: 5,
    //borderColor: '#97801aff',
    color: '#fff',
    padding: 10,
    margin: 5,
  },
  button: {
    color: '#fff',
    textDecorationLine: "underline",
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 3,
    marginRight: 15,
    marginLeft: 15, // Added margin as requested to not be close
  },
  tinyImage: {
    width: 12,
    height: 12,
  },
});