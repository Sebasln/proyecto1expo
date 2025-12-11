//////////////////////////////////////////////////////////
//    VAMOS A EVOLUCIONAR EL CÓDIGO ANTERIOR PARA      //
//    AÑADIR IMÁGENES A LA APP                        //
///////////////////////////////////////////////////////

import { LinearGradient } from "expo-linear-gradient";

///////////////////////////////////////////////////////
//         CAMBIAAAAAAAAAAAAAAAAAAAA!!!!!           //
/////////////////////////////////////////////////////

import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form'; // NOS PERMITE HACER EL DATA-BINDING
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
//import { Path, Defs, Stop } from "react-natie-svg";
//import * as Native from 'react-native';

import NavBar from "./nav_bar";

// IMPORTACIÓN DE ASSETS
//import emoji5 from "./assets/images/emoji5.png";

type FormData = {
  userId: string;
  passwd: string;
};

export default function LoginForm() {

  // METEMOS TODO ESTO === ANTES === DEL RETURN
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>();
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);

  /*const onSubmit = (data:String) => {
    // Simulate form submission
    console.log('Submitted Data:', data);
    Alert.alert("SE APRETÓ EL BOTÓN");
    setSubmittedData(data);
  };*/

  const onSubmit = (data: FormData) => {
    console.log(data);
    setSubmittedData(data);
  }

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
      <View style={{ width: '100%', alignSelf: 'flex-start' }}>
        <NavBar />
      </View>

      <LinearGradient // EN DIAGONAL
        style={StyleSheet.flatten([styles.container, styles.borderRadius, { width: '100%' }])}
        colors={['#12FFF7', 'purple']}
        //colors={['#B3FFAB','#12FFF7','purple']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={[styles.h1, { fontSize: 32, fontWeight: 'bold', marginBottom: 10 }]}>LA PASTELERÍA</Text>
        <View style={styles.table}>
          <View>
            <View style={{ flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' }}>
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
            <View style={{ flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' }}>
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

        <Text style={styles.text}>
          Desde 1995 creamos los mejores productos de pastelería para nuestros clientes. Y tú, ¿ya los has probado...?
        </Text>

        {/* 
            ============================
             *       FORMULARIO       *
            ============================
            */}
        <View>
          <Text style={styles.text}>Introduzca sus credenciales</Text>
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              // {field userId}
              <TextInput
                style={StyleSheet.flatten([styles.input, styles.borderRadius])}
                placeholder="Identificador"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
            name="userId"
            rules={{ required: 'Introduzca el user ID' }}
          />
          {errors.userId && <Text style={styles.errorText}>{errors.userId.message}</Text>}

          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              // {field PASSWD}
              <TextInput
                secureTextEntry={true} // Es una contraseña => **********
                style={StyleSheet.flatten([styles.input, styles.borderRadius])}
                placeholder="Password"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
            name="passwd"
            rules={{ required: 'You must enter your password' }}
          />
          {/*errors.passwd && <Text style={styles.errorText}>{errors.passwd.message}</Text>*/}

          {/* Submit Button */}
          <Button /*style={styles.button}*/ title="ENVIAR" onPress={handleSubmit(onSubmit)} />
          <Text style={styles.hidden}>Los datos fueron enviados</Text>
        </View>

        {/* 
            =================
             *  SENT DATA  *
            =================
        */}
        {submittedData && (
          <View style={styles.submittedContainer}>
            <Text style={styles.submittedTitle}>Submitted Data:</Text>

            <Text style={styles.h4}>Datos enviados</Text>
            {/* A ESTO SE LE LLAMA DATA BINDING  */}
            <Text>Usuario: {submittedData.userId}</Text>
            <Text>Contraseña: {submittedData.passwd}</Text>
          </View>
        )}

      </LinearGradient>
    </View>
  );
}

/**
 * CUIDADO CON OLVIDAR PONER DOS PUNTOS!! text: table:
 */

const styles = StyleSheet.create({

  //////////////////////////////////////////////////////////////////////////////////
  // AÑADIMOS LOS ESTILOS DE LOS NUEVOS COMPONENTES QUE NECESITAMOS EN EL FORMULARIO
  //////////////////////////////////////////////////////////////////////////////////

  input: {
    backgroundColor: '#fff', // VA ENTRECOMILLADO
    borderStyle: 'dotted',
    borderWidth: 5,
    borderColor: 'lightblue',
    height: 40,
    marginBottom: 10,
    padding: 8,
    width: 150,
  },
  errorText: {
    color: 'red',
    backgroundColor: '#fff',
    marginBottom: 10,
    padding: 5,
    borderRadius: 5,
  },
  //////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////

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
  h4: {
    color: 'lightgray',
    /*fontWeight: 'bold',*/
    fontFamily: 'verdana, arial, sans-serif',
  },
  hidden: {
    display: 'none',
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
  submittedTitle: {

  },
  submittedContainer: {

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
    display: 'contents',
    //float: 
  },
  tinyImage: {
    width: 12,
    height: 12,
  },
});
