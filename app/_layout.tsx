/////////////////////////////////////////////////////////
//     DESDE ESTE ARCHIVO DEFINIMOS EL MENÚ CON       //
//     LA NAVEGACIÓN (LAS RUTAS) DE NUESTRA APP      //
//     EN ESTE CASO, UTILIZAMOS UNA NAVEGACIÓN      //
//     TIPO PILA <=> LIFO                          //
////////////////////////////////////////////////////

import { Stack } from "expo-router"; // Importamos el componente pila

export default function RootLayout() {
  return <Stack>
    <Stack.Screen name="index" options={{headerTitle: "Hola" /*, headerShown: false*/}}/>
    <Stack.Screen name="productos" options={{headerTitle: "Delicatesen"}}/>
    <Stack.Screen name="login" options={{headerTitle: "Login"}}/>
  </Stack>;
}
