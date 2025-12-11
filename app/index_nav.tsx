//////////////////////////////////////////////////////////
//    VAMOS A EVOLUCIONAR EL CÓDIGO ANTERIOR PARA      //
//    AÑADIR IMÁGENES A LA APP                        //
///////////////////////////////////////////////////////

import { LinearGradient } from "expo-linear-gradient";
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from "react-native";
//import { Path, Defs, Stop } from "react-natie-svg";
//import * as Native from 'react-native';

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

      <Link href="/" style={styles.button}>
        INICIO
      </Link>

      <Link href="/productos" style={styles.button}>
        PRODUCTOS
      </Link>
      
      <Link href="/login" style={styles.button}>
        LOGIN
      </Link>

      <LinearGradient // EN DIAGONAL
        style={StyleSheet.flatten([styles.container, styles.borderRadius])}
        colors={['#12FFF7', 'purple']}
        //colors={['#B3FFAB','#12FFF7','purple']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <h1 style={styles.h1}>LA PASTELERÍA</h1>
        <table style={styles.table}>
          <tbody>
            <tr>
              <td style={styles.borderRadius}>
                DONUTS
              </td>
              <td style={StyleSheet.flatten([styles.borderWhite, styles.borderRadius])}>PESTIÑOS</td>
              <td style={styles.td}>MUFFINS<Pressable /></td>
            </tr>
            <tr>
              <td>TARTA</td>
              <td>BIZCOCHO</td>
              <td>BROWNIE</td>
            </tr>
          </tbody>
        </table>

      <Text style={styles.textCenter}>
        Desde 1995 creamos los mejores productos de pastelería para nuestros clientes. Y tú, ¿ya los has probado...?
      </Text>
      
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
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: '#332c62ff',
    alignItems: 'center',
  },
  text: {
    padding: 12,
    color: '#fff',
    //float: 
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
  button: {
    color: '#fff',
    textDecorationLine: "underline",
  },
  tinyImage: {
    width: 12,
    height: 12,
  },
});