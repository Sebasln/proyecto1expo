////////////////////////////////////////////////////
//    COMPONENTE INICIAL DE NUESTRA APP          //
//                                              //
/////////////////////////////////////////////////

import { LinearGradient } from "expo-linear-gradient";
import React, { useRef } from "react";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
import { useSharedValue } from "react-native-reanimated";
import Carousel, {
  ICarouselInstance,
  Pagination,
} from "react-native-reanimated-carousel";

// IMPORTACIÓN DE ASSETS
const donut = require("../assets/images/donut.png");
const brownie = require("../assets/images/chocolate-brownie.png");
const muffin = require("../assets/images/blueberry-muffin.png");

const data = [
  { image: donut, title: "Donut" },
  { image: brownie, title: "Brownie" },
  { image: muffin, title: "Muffin" },
];

const PAGE_WIDTH = Dimensions.get('window').width;

import NavBar from "./nav_bar";

export default function Index() {
  const progress = useSharedValue(0);
  const ref = useRef<ICarouselInstance>(null);

  const baseOptions = {
    vertical: false,
    width: PAGE_WIDTH * 0.8,
    height: 200,
  };

  const handlePaginationPress = (index: number) => { // Removed annotation to avoid TS error if not strict
    ref.current?.scrollTo({
      count: index - progress.value,
      animated: true,
    });
  };

  return (
    <View
      style={[styles.container, styles.borderRadius]}
    >
      <NavBar />

      <LinearGradient // EN DIAGONAL
        style={StyleSheet.flatten([styles.container, styles.borderRadius, { width: '100%' }])}
        colors={['#12FFF7', 'purple']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={[styles.h1, { fontSize: 32, fontWeight: 'bold', marginBottom: 10 }]}>LA PASTELERÍA</Text>

        {/* CAROUSEL */}
        <View style={{ alignItems: 'center', marginVertical: 20, height: 250 }}>
          <Carousel
            ref={ref}
            {...baseOptions}
            loop
            onProgressChange={progress}
            style={{ width: PAGE_WIDTH * 0.8 }}
            data={data}
            renderItem={({ item }) => (
              <View
                style={{
                  backgroundColor: 'rgba(255,255,255,0.3)',
                  borderRadius: 15,
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginLeft: '5%',
                  width: '90%'
                }}
              >
                <Image source={item.image} style={{ width: 100, height: 100, resizeMode: 'contain' }} />
                <Text style={{ color: 'white', fontWeight: 'bold', marginTop: 10 }}>{item.title}</Text>
              </View>
            )}
          />
          <Pagination.Basic
            progress={progress}
            data={data}
            dotStyle={{ backgroundColor: "rgba(255,255,255,0.5)", borderRadius: 50 }}
            activeDotStyle={{ backgroundColor: "#fff", borderRadius: 50 }}
            containerStyle={{ gap: 5, marginTop: 10 }}
            onPress={handlePaginationPress}
          />
        </View>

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

const styles = StyleSheet.create({
  borderRadius: {
    borderRadius: 8,
  },
  borderWhite: {
    borderStyle: 'solid',
    borderWidth: 2,
    borderColor: '#fff',
  },
  button: {
    color: '#fff',
    textDecorationLine: "underline",
    marginHorizontal: 5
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
    borderRadius: 8,
    padding: 12,
  },
  td: {
    justifyContent: 'center',
    borderStyle: 'solid',
    borderWidth: 2,
    borderRadius: 5,
    color: '#fff',
    padding: 5,
    margin: 10,
  },
  text: {
    padding: 12,
    color: '#fff',
  },
  textCenter: {
    padding: 12,
    color: '#fff',
    textAlign: 'center',
    alignItems: 'center',
  },
  nav_bar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    padding: 10,
    marginBottom: 0,
  }
});